// V2 screens switch (pilot, 16 Dec 2026; docs/ekran-v2/TEXNIKI_TETBIQ_PLANI.md, Codex Q15: a compile-time flag).
// A unit listed here shows its V2 overrides (src/data/screens/); false or missing = the old screens, nothing else changes.
// Turning a unit off: set it to false, run `node scripts/build-task-words.cjs` and `node scripts/check-all.cjs`.
export const SCREENS_ON: Record<number, boolean> = { 1: true };
