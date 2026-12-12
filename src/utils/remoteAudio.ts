// Recordings of Bölmə 5+ (AGENTS rule 16): not inside the app. When a lesson of a unit opens, the unit's files are
// downloaded once and kept in the app's document folder (not the cache, so the system does not delete them). A line whose
// file is not on the phone yet plays with expo-speech, as before. No internet → nothing breaks, the next lesson tries again.
// Later: “Bütün bölməni yüklə” for paid offline access is prefetchUnitAudio(unit) from a button.
import { Directory, File, Paths } from 'expo-file-system';
import type { VoiceRole } from '../config/voices';
import { REMOTE_AUDIO_BASE } from '../config/remoteAudio';
import { REMOTE_AUDIO_FILES, REMOTE_AUDIO_UNITS } from '../data/remoteAudioFiles';
import { audioKey } from './voiceRole';

const PARALLEL = 4;
const MAX_FAILURES = 3;
const running = new Map<number, Promise<void>>();
// One download per file: Bölmə 6 also lists Bölmə 5 files, so two unit runs must not write the same “.part” at once.
const inflight = new Map<string, Promise<void>>();

/** The phone's copy of a remote file (path = 'unitN/<id>'). */
function localFile(path: string): File {
  const [unit, id] = path.split('/');
  return new File(Paths.document, 'audio', unit, `${id}.m4a`);
}

/** The downloaded recording of a line, or undefined (not recorded remotely, or not on the phone yet). */
export function remoteAudioFor(text: string, role: VoiceRole): { uri: string } | undefined {
  const voices = REMOTE_AUDIO_FILES[audioKey(text)];
  if (!voices) return undefined;
  const path = voices[role] ?? voices.narrator ?? Object.values(voices)[0];
  if (!path) return undefined;
  try {
    const file = localFile(path);
    return file.exists && file.size > 0 ? { uri: file.uri } : undefined;
  } catch {
    return undefined;
  }
}

function download(path: string): Promise<void> {
  const busy = inflight.get(path);
  if (busy) return busy;
  const job = downloadOnce(path).finally(() => inflight.delete(path));
  inflight.set(path, job);
  return job;
}

async function downloadOnce(path: string): Promise<void> {
  const file = localFile(path);
  if (file.exists && file.size > 0) return;
  // Android writes the download straight into its target, so a cut-off download (no internet, app closed) would look like a
  // finished file. It goes to “<id>.m4a.part” first and gets its real name only once complete.
  const [unit, id] = path.split('/');
  const part = new File(Paths.document, 'audio', unit, `${id}.m4a.part`);
  try {
    if (part.exists) part.delete();
    await File.downloadFileAsync(`${REMOTE_AUDIO_BASE}/${path}.m4a`, part, { idempotent: true });
    part.moveSync(file, { overwrite: true });
  } catch (e) {
    try { if (part.exists) part.delete(); } catch { /* nothing to remove */ }
    throw e;
  }
}

/** Downloads every file a unit's lessons can play that is not on the phone yet. Safe to call on every lesson open:
 *  one run per unit at a time; stops after a few failures (no internet) and is tried again on the next lesson.
 *  One missing file does not stop the others. */
export function prefetchUnitAudio(unit: number | undefined): Promise<void> {
  const paths = unit ? REMOTE_AUDIO_UNITS[unit] : undefined;
  if (!unit || !paths?.length) return Promise.resolve();
  const busy = running.get(unit);
  if (busy) return busy;
  const run = (async () => {
    try {
      for (const folder of new Set(paths.map(p => p.split('/')[0]))) new Directory(Paths.document, 'audio', folder).create({ intermediates: true, idempotent: true });
      const todo = paths.filter(p => { try { const f = localFile(p); return !(f.exists && f.size > 0); } catch { return true; } });
      let next = 0;
      let failures = 0;
      const worker = async () => {
        while (failures < MAX_FAILURES && next < todo.length) {
          const path = todo[next++];
          try { await download(path); } catch { failures++; }
        }
      };
      await Promise.all(Array.from({ length: Math.min(PARALLEL, todo.length) }, worker));
    } catch {
      // No space, no folder: the lesson goes on with expo-speech.
    } finally {
      running.delete(unit);
    }
  })();
  running.set(unit, run);
  return run;
}
