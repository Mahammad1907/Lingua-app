// “Özünü dinlə” (V2 speaking screens, owner's S1 task 17 Dec 2026): the learner's own recording, kept only while its card
// is open — played back from the recorder's file, never uploaded, never carried to another card. The file is deleted
// when a new take replaces it, when the card changes and when the lesson screen closes (no temp files left behind).
import { File } from 'expo-file-system';

export function dropTake(uri?: string | null) {
  if (!uri) return;
  try { const f = new File(uri); if (f.exists) f.delete(); } catch { /* already gone, or not a local file (web) */ }
}
