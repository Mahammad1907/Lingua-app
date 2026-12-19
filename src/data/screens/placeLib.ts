// Places from the shared library (assets/art/places, any course) that are not table-art backgrounds (Faza 2, 19 Dec 2026:
// the owner's new pictures). SPEAK_PLACE_LIB (speakScene.ts) names the cards that sit there. Kept apart from speakScene.ts,
// which the node checks load (an image require only works in the app bundle).
export const PLACE_LIB = {
  cafeDoor: require('../../../assets/art/places/bg_cafe_door.webp'), // the café's entrance and terrace, evening
};
