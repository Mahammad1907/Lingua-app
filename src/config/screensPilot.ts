// V2 screens switch (pilot, 16 Dec 2026; docs/ekran-v2/TEXNIKI_TETBIQ_PLANI.md, Codex Q15: a compile-time flag).
// A unit listed here shows its V2 overrides (src/data/screens/); false or missing = the old screens, nothing else changes.
// Turning a unit off: set it to false, then rebuild what follows the lessons — `node scripts/build-task-words.cjs`,
// `node scripts/build-audio-manifest.cjs` (audioFiles.ts: the old cards' voices come back; their files stay in assets/audio),
// `python3 scripts/build-lipsync.py` — and run `node scripts/check-all.cjs`.
// Before changing the switch (or before a release): `node scripts/screens-switch-test.cjs` tries OFF and ON again in a
// temporary copy (rebuilds everything, check-all must be green both ways, ON → OFF → ON gives the same generated files).
export const SCREENS_ON: Record<number, boolean> = { 1: true, 6: true };

/** V2 screens whose code and content are ready but which wait for the owner (17 Dec 2026, night work): their unit is on,
 *  yet the card keeps its old screen. (u6d2_c07, S2 “Soruş və hazırla”, waited here for its pictures until the owner's
 *  images came on 18 Dec 2026; it is out now.) Taking an id out of this set is the same as turning a unit on: rebuild
 *  and run check-all (above). check-screens checks the waiting overrides with every other one. */
/** Faza 1 (18 Dec 2026): every new override waits here until the owner accepts the phase (FAZA1_PILOT_PLANI §6). */
/** Faza 3 (19 Dec 2026): Bölmə 1 lesson groups being moved onto V2 wait here until their group is checked. One line
 *  per group agent (parallel work, no shared line). */
const F3_D13: string[] = [];
const F3_D56: string[] = [];
const F3_D78: string[] = [];
/** Faza 2 (19 Dec 2026): the pilots of the new modes wait until the owner accepts the mode. One line per package. */
const F2_A: string[] = [];
const F2_B: string[] = ['d8_c13', 'u6d8_c10']; // R1.hara, R1.son
const F2_C: string[] = ['d2_c08' /* S1.ozun */, 'd7_c13' /* S3.temir */, 'd1_c11b' /* S3.baslat */, 'u2d3a_c04' /* S1.sekil */]; // S1 / S3 (package C)
const F2_D: string[] = ['d1_c04', 'd1_c10', 'd2_c03', 'u2d5_c05', 'u3d5a_c10']; // W1 (package D)
const F2_E: string[] = [];
export const SCREENS_WAITING: ReadonlySet<string> = new Set<string>([...F3_D13, ...F3_D56, ...F3_D78, ...F2_A, ...F2_B, ...F2_C, ...F2_D, ...F2_E]);
