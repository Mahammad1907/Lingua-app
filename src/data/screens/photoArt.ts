// V2 W1.sekil “Şəkil altı” (Faza 2): the pictures a learner sends in a chat. Existing HD art only (AGENTS 24, owner
// 18 Dec 2026: W1 photos of Bölmə 1–4 are in the app); no text in a picture, the same files for every course language.
// `top`: where the photo's frame sits on the tall picture (expo-image contentPosition), measured on the file.
export const PHOTO_ART = {
  // The course lounge (L1's place picture): its shelves, sofa and counter, without the empty floor.
  course_lounge: { src: require('../../../assets/screens/l1/bg_course_lounge.webp'), top: '36%' },
  // The party room (R1's room): the balloons, the sofa and the lights.
  party_room: { src: require('../../../assets/screens/r1/bg_party_room.webp'), top: '12%' },
} as const;
export type PhotoArt = keyof typeof PHOTO_ART;
