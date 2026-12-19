// V2 speaking screens (S1 “Danış”, owner's S1 task 17 Dec 2026): where the face-to-face partner sits — the place picture
// behind the table (TABLE_PLACE). Monotony rule (owner, 17 Dec 2026: not every lesson at a table): only the tasks listed
// here get the table scene; a task not listed shows the close face (TalkingFace) on its own, or no picture for someone
// without one. The key is the card id, `id@review` for its end-of-lesson version (it often happens somewhere else).
import type { TABLE_PLACE } from './tableArt';
import type { PLACE_LIB } from './placeLib';
import { GIVE_ART_VOICE } from './giveArt';

/** A pictured partner without a character of their own: their table pose (TABLE_ART) and voice (GIVE_ART_VOICE).
 *  curly = Ali (S2.sec d3_c10@review, 19 Dec 2026; strangerM2). */
export type StrangerArt = 'bun' | 'cafeman' | 'glasses' | 'curly';

export const SPEAK_PLACE: Record<string, keyof typeof TABLE_PLACE> = {
  d4_c10: 'course', // Dərs 4: İlora at the course lounge (L1 and S3 are at the café, 18 Dec 2026)
  'd4_c10@review': 'course', // the same course, in the evening
  u6d4_c08: 'cafe', // Bölmə 6 Dərs 4: the café worker at the counter
  'u6d4_c08@review': 'office', // the review: a colleague at the office (18 Dec 2026: the HD office, no silhouette)
  d4_c12: 'cafe', // S3: the new café worker (owner, 18 Dec 2026: one face, one person — the apron face is “Kafe işçisi”)
  'd4_c12@review': 'cafe', // the review: after class at the same café
  d7_c13: 'course', // S3.temir: Lamir (the review: İlora) at the course — too fast first, then slowly
  'd2_c08@review': 'cafe', // S1.ozun: İlora comes to the learner's café table (the main card: Lamir's close face at the course)
  // Faza 3, Bölmə 1 Dərs 1 / 3 (unit1_d1d3.ts):
  d1_c08: 'cafe', // İlora says goodbye at the café table in the evening
  'd1_c08@review': 'course', // the review: after class at the course
  d3_c11: 'course', // Nora (bun) meets the learner at the course
  'd3_c11@review': 'cafe', // the review: at the café
  // Faza 5 B, Bölmə 3 (unit3_b.ts): the woman with glasses (“Yeni tanış”) face to face; S3 cards keep one place for both versions.
  'u3d4_c16': 'cafe',
  'u3d4_c16@review': 'course',
  'u3d5b_c11': 'cafe',
  'u3d5b_c11@review': 'course',
  'u3d6_c05': 'cafe',
  'u3d6_c05@review': 'course',
  'u3d8_c09': 'cafe',
  'u3d8_c09@review': 'course',
  'u3d4_c07': 'course',
  'u3d4_c07@review': 'course',
  b3_d4_p2: 'course',
  'b3_d4_p2@review': 'cafe',
  // Faza 4 G4 (S), Bölmə 2 (unit2_s.ts): Nora (bun) at the course / café; the registrar (glasses) at the course's office.
  u2d2_c15: 'course', 'u2d2_c15@review': 'office',
  u2d8_c13: 'cafe', 'u2d8_c13@review': 'course',
  u2d4_c03: 'office', 'u2d4_c03@review': 'course',
  u2d3c_c11: 'office', 'u2d3c_c11@review': 'office', // S3: S3Talk takes the main card's place for both versions
  u2d8_c09: 'course', 'u2d8_c09@review': 'course',
  u2d5_c12: 'course', 'u2d5_c12@review': 'course',
  b2_d6_p3: 'cafe', 'b2_d6_p3@review': 'course',
};

/** A partner without a character of their own, drawn at the table: the pose (TABLE_ART) for the card. Their voice must
 *  be the pose's voice (GIVE_ART_VOICE) and every line they say must have a mouth timeline
 *  (scripts/lib/lipsync-scene.json) — check-screens checks both. One face is one person (check-screens: one name). */
export const SPEAK_STRANGER: Record<string, StrangerArt> = {
  u6d4_c08: 'cafeman', // the café worker (“Kafe işçisi”, strangerM; owner 18 Dec 2026) — the same man as in Bölmə 1 (L1, S3)
  'u6d4_c08@review': 'glasses', // the colleague (“Həmkarın”, strangerF: “Milk?”) — her table pose, mouth from p1_glasses_talk
  d4_c12: 'cafeman', // S3 “Kafe işçisi” (strangerM); the bun face is Nora, never a stranger (owner, 18 Dec 2026)
  'd4_c12@review': 'cafeman',
  d3_c11: 'bun', // Nora (strangerF), “Nice to meet you!” (Faza 3, Dərs 3)
  'd3_c11@review': 'bun',
  // Faza 5 B, Bölmə 3: the woman with glasses (“Yeni tanış”, strangerF) — one face, one person.
  'u3d4_c16': 'glasses',
  'u3d4_c16@review': 'glasses',
  'u3d5b_c11': 'glasses',
  'u3d5b_c11@review': 'glasses',
  'u3d6_c05': 'glasses',
  'u3d6_c05@review': 'glasses',
  'u3d8_c09': 'glasses',
  'u3d8_c09@review': 'glasses',
  'u3d4_c07': 'glasses',
  'u3d4_c07@review': 'glasses',
  b3_d4_p2: 'glasses',
  'b3_d4_p2@review': 'glasses',
  // Faza 4 G4 (S), Bölmə 2: Nora is the bun face; the woman with glasses is “Yeni tanış” (she works at the course's registration desk).
  u2d2_c15: 'bun', 'u2d2_c15@review': 'glasses',
  u2d8_c13: 'bun', 'u2d8_c13@review': 'bun',
  u2d4_c03: 'glasses', 'u2d4_c03@review': 'glasses',
  u2d3c_c11: 'glasses', 'u2d3c_c11@review': 'glasses',
  u2d8_c09: 'glasses', 'u2d8_c09@review': 'glasses',
  u2d5_c12: 'glasses', 'u2d5_c12@review': 'glasses',
  b2_d6_p3: 'bun', 'b2_d6_p3@review': 'bun',
};

/** The voice of the stranger pictured on card `key` (`id` or `id@review`): their picture's own voice. The screen data
 *  sets it as the task's `voice` (voiceRole voicedLines), so the manifest, the mouth timeline and the playback all use
 *  the picture's voice — a descriptor like “Kafe işçisi” never goes through the man/woman word guess (AGENTS 22). */
export const strangerVoice = (key: string): (typeof GIVE_ART_VOICE)[StrangerArt] | undefined => {
  const art = SPEAK_STRANGER[key];
  return art ? GIVE_ART_VOICE[art] : undefined;
};

/** A card listed here sits at a shared-library place (PLACE_LIB, tableArt.ts) instead of a TABLE_PLACE. */
export const SPEAK_PLACE_LIB: Record<string, keyof typeof PLACE_LIB> = {
  d1_c11b: 'cafeDoor', // S3.baslat: a terrace table at the café door — the learner opens and closes the talk (main and review)
};
