// V2 speaking screens (S1 “Danış”, owner's S1 task 17 Dec 2026): where the face-to-face partner sits — the place picture
// behind the table (TABLE_PLACE). Monotony rule (owner, 17 Dec 2026: not every lesson at a table): only the tasks listed
// here get the table scene; a task not listed shows the close face (TalkingFace) on its own, or no picture for someone
// without one. The key is the card id, `id@review` for its end-of-lesson version (it often happens somewhere else).
import type { TABLE_PLACE } from './tableArt';

/** A pictured partner without a character of their own: their table pose (TABLE_ART) and voice (GIVE_ART_VOICE). */
export type StrangerArt = 'bun' | 'cafeman' | 'glasses';

export const SPEAK_PLACE: Record<string, keyof typeof TABLE_PLACE> = {
  d4_c10: 'course', // Dərs 4: İlora at the course lounge (L1 and S3 are at the café, 18 Dec 2026)
  'd4_c10@review': 'course', // the same course, in the evening
  u6d4_c08: 'cafe', // Bölmə 6 Dərs 4: the café worker at the counter
  'u6d4_c08@review': 'office', // the review: a colleague at the office (18 Dec 2026: the HD office, no silhouette)
  d4_c12: 'cafe', // S3: the café's new waiter (owner, 18 Dec 2026: one face, one person — the apron face is the waiter)
  'd4_c12@review': 'cafe', // the review: after class at the same café
};

/** A partner without a character of their own, drawn at the table: the pose (TABLE_ART) for the card. Their voice must
 *  be the pose's voice (GIVE_ART_VOICE) and every line they say must have a mouth timeline
 *  (scripts/lib/lipsync-scene.json) — check-screens checks both. One face is one person (check-screens: one name). */
export const SPEAK_STRANGER: Record<string, StrangerArt> = {
  u6d4_c08: 'cafeman', // the café's waiter (“Ofisiant”, strangerM) — the same man as in Bölmə 1 (L1, S3)
  'u6d4_c08@review': 'glasses', // the colleague (“Həmkarın”, strangerF: “Milk?”) — her table pose, mouth from p1_glasses_talk
  d4_c12: 'cafeman', // S3 “Ofisiant” (strangerM); the bun face is Nora, never a stranger (owner, 18 Dec 2026)
  'd4_c12@review': 'cafeman',
};
