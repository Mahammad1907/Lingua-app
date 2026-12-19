// Pictures of Bölmə 5+ (AGENTS rule 16, owner 18 Dec 2026) and the decor pictures of Bölmə 3–4 (owner 19 Dec 2026): not inside the app. When a lesson of a unit opens, the unit's
// ready pictures are downloaded once into the cache and kept. Same pattern as src/utils/remoteAudio.ts (“.part” file,
// 4 in parallel, stops after a few failures, tried again on the next lesson).
//
// OFFLINE (owner: “İnternet olmasa tapşırıq həllolunmaz qalmasın; şəkil yüklənməməsi öyrənənin səhvi sayılmasın”):
// a picture that is not on the phone simply is not there — remoteImageUri() is undefined, <RemoteImage> shows its
// `fallback` (default: nothing), no error reaches the learner, and no answer is ever judged by a picture's presence.
// A task must be answerable from its text; the picture only decorates or shows the scene. A picture a screen shows that
// is not on the phone is tried again while it is shown (ensureRemoteImage, every RETRY_MS), and appears when it arrives.
import { useEffect, useSyncExternalStore } from 'react';
import { Directory, File, Paths } from 'expo-file-system';
import { REMOTE_IMAGES_BASE } from '../config/remoteImages';
import { REMOTE_IMAGES, REMOTE_IMAGE_UNITS } from '../data/remoteImageFiles';

const PARALLEL = 4;
const MAX_FAILURES = 3;
/** A picture a screen is showing but the phone does not have is tried again at most this often (ms) while it is shown. */
export const RETRY_MS = 30_000;
/** A picture the server keeps sending broken (or the phone keeps losing) is not fetched forever: at most this many
 *  tries per picture while the app runs (≈ 5 min at RETRY_MS); the next app start tries again. */
const MAX_TRIES = 10;
const tries = new Map<string, number>();
const lastTry = new Map<string, number>();
const running = new Map<number, Promise<void>>();
const inflight = new Map<string, Promise<void>>();
/** Pictures whose last download failed (offline, server error) and that are not on the phone: the screen says
 *  “Şəkil yüklənmədi.” for them; before the first answer it says “Yüklənir…” (owner, 19 Dec 2026). */
const failed = new Set<string>();
const listeners = new Set<() => void>();
let version = 0;
const notify = () => { version++; listeners.forEach(l => l()); };
// A download starting or ending (arrived or failed): a screen that waits a moment for a set of pictures to appear together
// (S2's Tessa: the pose and its two layers) learns here whether they are still coming.
const busyListeners = new Set<() => void>();
const notifyBusy = () => { busyListeners.forEach(l => l()); };

// The cache is kept per REMOTE_IMAGES_BASE commit: a picture redrawn under the same name (Tessa's table pose, 18 Dec 2026)
// is downloaded again when the base moves to its new commit — a phone never keeps showing the old bytes. The other
// commits' copies are removed once per app run (cleanOld), so the cache holds one library.
const VERSION = (REMOTE_IMAGES_BASE.match(/\/([0-9a-f]{40})\//)?.[1] ?? 'base').slice(0, 12);
function root(): Directory { return new Directory(Paths.cache, 'images', 'shared'); }
function dir(): Directory { return new Directory(root(), VERSION); }
let cleaned = false;
/** Removes what an older library left in the cache (another commit's folder; files of the first, unversioned cache). */
function cleanOld(): void {
  if (cleaned) return;
  cleaned = true;
  try {
    const r = root();
    if (!r.exists) return;
    for (const item of r.list()) if (item.name !== VERSION) item.delete();
  } catch { /* nothing to remove, or it is removed next time */ }
}
function localFile(id: string): File { return new File(dir(), `${id}.webp`); }

function onPhone(id: string): boolean {
  try { const f = localFile(id); return f.exists && f.size > 0; } catch { return false; }
}

/** The downloaded picture's address, or undefined (unknown id, not ready, or not on the phone yet). */
export function remoteImageUri(id: string): string | undefined {
  if (!REMOTE_IMAGES[id]?.ready || !onPhone(id)) return undefined;
  try { return localFile(id).uri; } catch { return undefined; }
}

/** Throws away a cached copy that would not decode (cut-off or damaged file) so the next lesson downloads it again. */
export function discardRemoteImage(id: string): void {
  try { const f = localFile(id); if (f.exists) f.delete(); } catch { /* nothing to remove */ }
  // The broken copy is gone: until a new download arrives the screen says “Şəkil yüklənmədi.”, never “Yüklənir…” for
  // good (Opus review, 19 Dec 2026). A later successful download clears it.
  failed.add(id);
  notify();
  notifyBusy();
}

async function downloadOnce(id: string): Promise<void> {
  const file = localFile(id);
  if (file.exists && file.size > 0) return;
  const part = new File(dir(), `${id}.webp.part`);
  try {
    if (part.exists) part.delete();
    await File.downloadFileAsync(`${REMOTE_IMAGES_BASE}/${id}.webp`, part, { idempotent: true });
    part.moveSync(file, { overwrite: true });
  } catch (e) {
    try { if (part.exists) part.delete(); } catch { /* nothing to remove */ }
    throw e;
  }
}

function download(id: string): Promise<void> {
  const busy = inflight.get(id);
  if (busy) return busy;
  const job = downloadOnce(id).then(() => { failed.delete(id); notify(); }, e => { failed.add(id); throw e; })
    .finally(() => { inflight.delete(id); notifyBusy(); });
  inflight.set(id, job);
  notifyBusy();
  return job;
}

/** Downloads the unit's ready pictures that are not on the phone yet (into the cache). Safe to call on every lesson open:
 *  one run per unit at a time; stops after a few failures (no internet); never throws. */
export function prefetchUnitImages(unit: number | undefined): Promise<void> {
  const ids = unit ? REMOTE_IMAGE_UNITS[unit] : undefined;
  if (!unit || !ids?.length) return Promise.resolve();
  const busy = running.get(unit);
  if (busy) return busy;
  const run = (async () => {
    try {
      cleanOld();
      dir().create({ intermediates: true, idempotent: true });
      const todo = ids.filter(id => !onPhone(id));
      let next = 0; let failures = 0;
      const worker = async () => {
        while (failures < MAX_FAILURES && next < todo.length) {
          try { await download(todo[next++]); } catch { failures++; }
        }
      };
      await Promise.all(Array.from({ length: Math.min(PARALLEL, todo.length) }, worker));
    } catch {
      // No space, no folder: the lesson goes on without its pictures.
    } finally {
      running.delete(unit);
    }
  })();
  running.set(unit, run);
  return run;
}

/** One picture a screen shows now but the phone does not have (the lesson opened offline, the network is back since):
 *  downloaded at most once per RETRY_MS; never throws, never blocks — until it is here the screen shows its fallback. */
export function ensureRemoteImage(id: string): void {
  if (!REMOTE_IMAGES[id]?.ready || onPhone(id)) return;
  const now = Date.now();
  if (now - (lastTry.get(id) ?? -Infinity) < RETRY_MS) return;
  lastTry.set(id, now);
  const n = tries.get(id) ?? 0;
  if (n >= MAX_TRIES) return;
  tries.set(id, n + 1);
  try { dir().create({ intermediates: true, idempotent: true }); } catch { failed.add(id); notifyBusy(); return; }
  download(id).catch(() => { /* offline: tried again later */ });
}

/** The picture is being downloaded right now (the unit's download or a screen's retry). Offline the try fails at once, so
 *  this is false again: a screen never waits for a picture that is not coming. */
export function remoteImageComing(id: string): boolean { return inflight.has(id); }

const subscribeBusy = (l: () => void) => { busyListeners.add(l); return () => { busyListeners.delete(l); }; };
/** Any of these pictures (ids separated by spaces) is being downloaded now, as state: changes when a download starts or
 *  ends (also a failed one). The answer itself is the store's snapshot, so the React Compiler never keeps an old one. */
export function useRemoteImagesComing(ids: string): boolean {
  const get = () => ids.split(' ').some(id => inflight.has(id));
  return useSyncExternalStore(subscribeBusy, get, get);
}

/** The line a screen shows while some of its pictures (ids separated by spaces, only the missing ones) are not on the
 *  phone: “Yüklənir…” until a download has really failed, then “Şəkil yüklənmədi.” (owner, 19 Dec 2026). Once one has
 *  failed, a later retry does not switch it back to “Yüklənir…” (no flicker offline every RETRY_MS). */
export function useRemoteImagesFailed(ids: string): boolean {
  // A picture that is not in the library yet (not `ready`) is never coming: it counts as failed, so offline the screen
  // never says “Yüklənir…” for good (Opus review, 19 Dec 2026).
  const get = () => ids.split(' ').filter(Boolean).some(id => !REMOTE_IMAGES[id]?.ready || failed.has(id));
  return useSyncExternalStore(subscribeBusy, get, get);
}
export const PICTURE_LOADING = 'Yüklənir…';
export const PICTURE_FAILED = 'Şəkil yüklənmədi.';

/** Changes whenever a download finishes or a file is discarded (a picture that broke may be whole again). */
export const remoteImagesVersion = () => version;

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
/** The library's version as state (a download finished, a file was discarded). */
export function useRemoteImagesVersion(): number {
  return useSyncExternalStore(subscribe, remoteImagesVersion, remoteImagesVersion);
}

/** The picture's address as state: re-renders when a download finishes, so a picture appears without reopening the lesson.
 *  The address is the store's snapshot itself (not computed beside it): the React Compiler memoizes a plain call by its
 *  arguments, so `remoteImageUri(id)` next to the subscription kept the first (empty) answer and a picture downloaded
 *  while its screen was open never appeared (found 18 Dec 2026 in the web bundle). */
export function useRemoteImage(id: string): string | undefined {
  const get = () => remoteImageUri(id);
  const uri = useSyncExternalStore(subscribe, get, get);
  // Not on the phone while it is shown: tried again now and every RETRY_MS (the download's end re-renders it).
  useEffect(() => {
    if (!id || uri) return;
    ensureRemoteImage(id);
    const t = setInterval(() => ensureRemoteImage(id), RETRY_MS);
    return () => clearInterval(t);
  }, [id, uri]);
  return uri;
}
