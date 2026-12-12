// Where the recordings kept outside the app are downloaded from (AGENTS rule 16, docs/BIRTALK.md §3.7).
// The ONE place to change: moving to another host (e.g. Supabase Storage for paid offline access) is this file only;
// the path after the base stays `<unitN>/<id>.m4a` (audio-remote/<language>/ in the repository, src/data/remoteAudioFiles.ts).
//
// Now (12 Dec 2026): the public GitHub repository, raw files of a fixed commit. A commit (not a branch) never changes, so a
// file once downloaded stays right. When new units are voiced: commit audio-remote/, then put that commit here
// (check-remote-audio fails while the commit lacks a file the app lists).
// jsDelivr (cdn.jsdelivr.net/gh/…) would be a CDN in front of the same files; it was not used because it limits the size of
// a GitHub repository it serves (this one is ~150 MB) — not verified from here; switch only after a test on the phone.

/** The course language's folder: audio-remote/en/unitN/… (another course language gets its own folder). */
export const REMOTE_AUDIO_LANG = 'en';
export const REMOTE_AUDIO_BASE = `https://raw.githubusercontent.com/mahammad1907/lingua-app/ee7214d9d69143433d5c65bb06df85140a381603/audio-remote/${REMOTE_AUDIO_LANG}`;
