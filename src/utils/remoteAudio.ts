// Recordings of Bölmə 5+ (AGENTS rule 16): not inside the app. When a lesson of a unit opens, the unit's files are
// downloaded once and kept on the phone. A line whose file is not on the phone yet plays with expo-speech, as before.
// No internet → nothing breaks, the next lesson tries again.
//
// Two places on the phone (user, 12 Dec 2026):
//  • 'cache'   — Paths.cache/audio/<lang>/unitN: what every learner gets by opening a lesson. Not in iCloud backups; the
//                system may delete it when storage runs low, and then it is downloaded again on the next lesson.
//  • 'offline' — Paths.document/offline-audio/<lang>/unitN: paid offline access (a “Bölməni yüklə” button, later, with the
//                subscription) = downloadUnitForOffline(unit). Not deleted by the system.
//                ⚠ Not yet kept out of iCloud/Android backups: expo-file-system 57 has no “exclude from backup” API; that
//                needs a small native module or config plugin (docs/YOXLAMA_VE_ISLER.md §3) before the button ships.
import { Directory, File, Paths } from 'expo-file-system';
import type { VoiceRole } from '../config/voices';
import { REMOTE_AUDIO_BASE, REMOTE_AUDIO_LANG } from '../config/remoteAudio';
import { REMOTE_AUDIO_FILES, REMOTE_AUDIO_UNITS } from '../data/remoteAudioFiles';
import { audioKey } from './voiceRole';

type Store = 'cache' | 'offline';

const PARALLEL = 4;
const MAX_FAILURES = 3;
const running = new Map<string, Promise<void>>();
// One download per file and place: Bölmə 6 also lists Bölmə 5 files, so two unit runs must not write the same “.part”.
const inflight = new Map<string, Promise<void>>();

function root(store: Store): Directory {
  return store === 'offline'
    ? new Directory(Paths.document, 'offline-audio', REMOTE_AUDIO_LANG)
    : new Directory(Paths.cache, 'audio', REMOTE_AUDIO_LANG);
}

/** The phone's copy of a remote file (path = 'unitN/<id>'). */
function localFile(store: Store, path: string): File {
  const [unit, id] = path.split('/');
  return new File(root(store), unit, `${id}.m4a`);
}

function onPhone(store: Store, path: string): boolean {
  try {
    const f = localFile(store, path);
    return f.exists && f.size > 0;
  } catch {
    return false;
  }
}

/** The downloaded recording of a line, or undefined (not recorded remotely, or not on the phone yet). Offline copy first.
 *  `exact`: only the speaker's own voice (no narrator, no other voice). */
export function remoteAudioFor(text: string, role: VoiceRole, exact = false): { uri: string } | undefined {
  const voices = REMOTE_AUDIO_FILES[audioKey(text)];
  if (!voices) return undefined;
  const path = exact ? voices[role] : voices[role] ?? voices.narrator ?? Object.values(voices)[0];
  if (!path) return undefined;
  for (const store of ['offline', 'cache'] as const) {
    if (onPhone(store, path)) {
      try { return { uri: localFile(store, path).uri }; } catch { /* try the other place */ }
    }
  }
  return undefined;
}

function download(store: Store, path: string): Promise<void> {
  const key = `${store}:${path}`;
  const busy = inflight.get(key);
  if (busy) return busy;
  const job = downloadOnce(store, path).finally(() => inflight.delete(key));
  inflight.set(key, job);
  return job;
}

async function downloadOnce(store: Store, path: string): Promise<void> {
  const file = localFile(store, path);
  if (file.exists && file.size > 0) return;
  // Android writes the download straight into its target, so a cut-off download (no internet, app closed) would look like a
  // finished file. It goes to “<id>.m4a.part” first and gets its real name only once complete.
  const [unit, id] = path.split('/');
  const part = new File(root(store), unit, `${id}.m4a.part`);
  try {
    if (part.exists) part.delete();
    await File.downloadFileAsync(`${REMOTE_AUDIO_BASE}/${path}.m4a`, part, { idempotent: true });
    part.moveSync(file, { overwrite: true });
  } catch (e) {
    try { if (part.exists) part.delete(); } catch { /* nothing to remove */ }
    throw e;
  }
}

/** The first build (12 Dec, commit 2007111) kept the files in Paths.document/audio; they now live in the cache. */
let oldRemoved = false;
function removeOldFolder() {
  if (oldRemoved) return;
  oldRemoved = true;
  try {
    const old = new Directory(Paths.document, 'audio');
    if (old.exists) old.delete();
  } catch { /* tried once per app start */ }
}

function fetchUnit(store: Store, unit: number | undefined): Promise<void> {
  const paths = unit ? REMOTE_AUDIO_UNITS[unit] : undefined;
  if (!unit || !paths?.length) return Promise.resolve();
  const key = `${store}:${unit}`;
  const busy = running.get(key);
  if (busy) return busy;
  const run = (async () => {
    try {
      removeOldFolder();
      for (const folder of new Set(paths.map(p => p.split('/')[0]))) new Directory(root(store), folder).create({ intermediates: true, idempotent: true });
      // A file already kept for offline use is not downloaded again into the cache.
      const todo = paths.filter(p => !onPhone(store, p) && !(store === 'cache' && onPhone('offline', p)));
      let next = 0;
      let failures = 0;
      const worker = async () => {
        while (failures < MAX_FAILURES && next < todo.length) {
          const path = todo[next++];
          try { await download(store, path); } catch { failures++; }
        }
      };
      await Promise.all(Array.from({ length: Math.min(PARALLEL, todo.length) }, worker));
    } catch {
      // No space, no folder: the lesson goes on with expo-speech.
    } finally {
      running.delete(key);
    }
  })();
  running.set(key, run);
  return run;
}

/** Downloads every file a unit's lessons can play that is not on the phone yet (into the cache). Safe to call on every
 *  lesson open: one run per unit at a time; stops after a few failures (no internet) and is tried again on the next lesson.
 *  One missing file does not stop the others. */
export function prefetchUnitAudio(unit: number | undefined): Promise<void> {
  return fetchUnit('cache', unit);
}

/** Paid offline access (no button yet): keeps the whole unit in the offline folder. */
export function downloadUnitForOffline(unit: number): Promise<void> {
  return fetchUnit('offline', unit);
}

/** How many of a unit's files are kept for offline use, out of how many (for the future button). */
export function offlineUnitProgress(unit: number): { have: number; total: number } {
  const paths = REMOTE_AUDIO_UNITS[unit] ?? [];
  return { have: paths.filter(p => onPhone('offline', p)).length, total: paths.length };
}
