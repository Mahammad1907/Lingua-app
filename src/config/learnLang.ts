// The language being learned, in one place (owner, 17 Dec 2026: German and Russian may come later). Speech recognition,
// text-to-speech and grading read the code from here; new screens never write 'en-US' themselves.
export const LEARN_LANG = {
  /** BCP-47 tag for speech recognition and expo-speech. */
  speech: 'en-US',
  /** Locale for the Android offline recognition model download. */
  offlineModel: 'en-US',
} as const;
