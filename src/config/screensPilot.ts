// V2 screens switch (pilot, 16 Dec 2026; docs/ekran-v2/TEXNIKI_TETBIQ_PLANI.md, Codex Q15: a compile-time flag).
// A unit listed here shows its V2 overrides (src/data/screens/); false or missing = the old screens, nothing else changes.
// Turning a unit off: set it to false, then rebuild what follows the lessons — `node scripts/build-task-words.cjs`,
// `node scripts/build-audio-manifest.cjs` (audioFiles.ts: the old cards' voices come back; their files stay in assets/audio),
// `python3 scripts/build-lipsync.py` — and run `node scripts/check-all.cjs`.
// Before changing the switch (or before a release): `node scripts/screens-switch-test.cjs` tries OFF and ON again in a
// temporary copy (rebuilds everything, check-all must be green both ways, ON → OFF → ON gives the same generated files).
export const SCREENS_ON: Record<number, boolean> = { 1: true, 6: true };

/** V2 screens whose code and content are ready but which wait for the owner (17 Dec 2026, night work): their unit is on,
 *  yet the card keeps its old screen. u6d2_c07 (S2 “Soruş və hazırla”) waits for its pictures — Tessa's table pose
 *  (the one drawn has cut fingers) and the coffee set (50.5 KB, AGENTS 16: no picture is added without the owner's OK);
 *  docs/ekran-v2/vizual/v3/SEKIL_EHTIYACLARI.md. Taking an id out of this set is the same as turning a unit on: rebuild
 *  and run check-all (above). check-screens checks the waiting overrides with every other one. */
/** Faza 1 (18 Dec 2026): every new override waits here until the owner accepts the phase (FAZA1_PILOT_PLANI §6). */
export const SCREENS_WAITING: ReadonlySet<string> = new Set([
  'u6d5_c08', // Faza 1 pilot (18 Dec 2026): L1.hazirla, waits for its mockup approval, the salad/sandwich pictures and one recording
  'd4_c08', // Faza 1 pilot: S1.novbe
  'd4_c11', // Faza 1 pilot: S1.basla
  'd4_p3', // Faza 1 pilot (18 Dec 2026): L1.kime pool, waits for the owner's acceptance of Faza 1
  'd4_c06', // Faza 1 pilot: W1.cavab
  'd4_p1', // Faza 1 pilot: W1.cavab pool
  'd4_p2', // Faza 1 pilot: W1.qaralama pool
  'u6d6_c06', // Faza 1 pilot: W1.qaralama
]);
