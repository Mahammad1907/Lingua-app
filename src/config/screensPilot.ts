// V2 screens switch (pilot, 16 Dec 2026; docs/ekran-v2/TEXNIKI_TETBIQ_PLANI.md, Codex Q15: a compile-time flag).
// A unit listed here shows its V2 overrides (src/data/screens/); false or missing = the old screens, nothing else changes.
// Turning a unit off: set it to false, then rebuild what follows the lessons — `node scripts/build-task-words.cjs`,
// `node scripts/build-audio-manifest.cjs` (audioFiles.ts: the old cards' voices come back; their files stay in assets/audio),
// `python3 scripts/build-lipsync.py` — and run `node scripts/check-all.cjs`.
// Before changing the switch (or before a release): `node scripts/screens-switch-test.cjs` tries OFF and ON again in a
// temporary copy (rebuilds everything, check-all must be green both ways, ON → OFF → ON gives the same generated files).
export const SCREENS_ON: Record<number, boolean> = { 1: true, 6: true };
