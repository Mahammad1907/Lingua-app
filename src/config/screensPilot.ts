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
const F3_D13: string[] = ['d1_c05', 'd1_c07a', 'd1_c08', 'd1_c11a', 'd1_p2', 'd3_c11', 'd3_c12', 'd3_c13', 'd3_p2'];
const F3_D56: string[] = ['d5_c06', 'd5_c07', 'd5_c10', 'd5_c11', 'd5_c12', 'd5_c13', 'd5_p1', 'd5_p2', 'd5_p3', 'd6_c02', 'd6_c06', 'd6_c08', 'd6_c10', 'd6_c11', 'd6_c12', 'd6_p3'];
const F3_D78: string[] = ['d7_c11', 'd7_c08', 'd8_c04', 'd8_c05', 'd8_c06', 'd8_c09', 'd8_c08', 'd8_c12', 'd8_p1'];
/** Faza 2 (19 Dec 2026): the pilots of the new modes wait until the owner accepts the mode. One line per package. */
const F2_A: string[] = ['d3_c05', 'd1_c07b', 'd5_c02', 'u2d3a_c12', 'u2d1a_c05']; // L1.tap, L1.qeyd, L1.tap masa, L1.ferq, L1.qerar (package A)
const F2_B: string[] = ['d8_c13', 'u6d8_c10']; // R1.hara, R1.son
const F2_C: string[] = ['d2_c08' /* S1.ozun */, 'd7_c13' /* S3.temir */, 'd1_c11b' /* S3.baslat */, 'u2d3a_c04' /* S1.sekil */]; // S1 / S3 (package C)
const F2_D: string[] = ['d1_c04', 'd1_c10', 'd2_c03', 'u2d5_c05', 'u3d5a_c10']; // W1 (package D)
const F2_E: string[] = ['d3_c10']; // S2.sec (S2.qeyd u2d4_c12 held: askModes.ts s2QeydHeld)
// Faza 5 B (L1, S)
const F5_B: string[] = ['u3d4_c16', 'u3d5b_c11', 'u3d6_c05', 'u3d8_c09', 'u3d4_c07', 'b3_d4_p2'];
// Faza 5 A (W1, R1)
const F5_A: string[] = ['u3d1_c08', 'u3d2b_c03', 'u3d2b_c05', 'u3d2a_c16', 'u3d3a_c05', 'u3d3a_c07', 'u3d3a_c12', 'u3d4_c10', 'u3d4_c15', 'u3d4_c14', 'u3d5b_c06', 'u3d5b_c15', 'u3d6_c16', 'u3d6_c13', 'u3d7_c05', 'u3d7_c07', 'u3d7_c11', 'u3d7_c12', 'u3d7_c13', 'u3d8_c12', 'u3d8_c11', 'b3_d1_p1', 'b3_d1_p2', 'b3_d4_p1', 'b3_d4_p3', 'b3_d6_p1', 'b3_d7_p1', 'b3_d7_p2', 'b3_d8_p1'];
// Faza 4 G1 (W1)
const F4_G1: string[] = ['u2d1b_c12', 'u2d7b_c16', 'u2d8_c12', 'u2d1a_c11', 'u2d7a_c10', 'u2d8_c08',
  'u2d1b_c09', 'u2d7a_c09', 'u2d3b_c17', 'u2d6_c12', 'u2d8_c10', 'u2d2_c13',
  'b2_d2_p2', 'b2_d5_p3', 'b2_d6_p1', 'b2_d6_p2', 'b2_d8_p2', 'u2d1b_c11'];
// Faza 4 G3 (L1)
const F4_G3: string[] = ['u2d1a_c07', 'u2d2_c08', 'u2d3b_c05', 'u2d4_c11', 'u2d5_c11', 'u2d6_c14', 'u2d6_c09', 'u2d7a_c14', 'u2d8_c04', 'u2d8_c06', 'u2d3a_c14', 'u2d3b_c14', 'u2d2_c03', 'u2d2_c16', 'u2d6_c03', 'u2d8_c03', 'u2d3a_c15', 'u2d3b_c13', 'u2d1b_c07', 'u2d3c_c05', 'u2d4_c05', 'u2d7a_c05', 'u2d7b_c05', 'u2d3a_c06', 'u2d3b_c15', 'u2d5_c15', 'u2d7a_c12', 'u2d7b_c07', 'u2d7b_c15', 'u2d3b_c07'];
// Faza 4 G4 (S)
const F4_G4: string[] = ['u2d2_c15', 'u2d3b_c11', 'u2d3b_c16', 'b2_d6_p3', 'u2d3c_c11', 'u2d4_c03', 'u2d5_c12', 'u2d8_c09', 'u2d8_c13'];
// Faza 6 (existing material)
const F6_A: string[] = ['u4d4_c13', 'u4d5_c16', 'u4d5_c13', 'u4d6_c13', 'u4d8_c09', 'u4d6_c12', 'u4d5_c12', 'b4_d4_p1', 'b4_d4_p3', 'b4_d5_p2', 'b4_d6_p2'];
export const SCREENS_WAITING: ReadonlySet<string> = new Set<string>([...F3_D13, ...F3_D56, ...F3_D78, ...F2_A, ...F2_B, ...F2_C, ...F2_D, ...F2_E, ...F4_G1, ...F4_G3, ...F4_G4, ...F5_B, ...F5_A, ...F6_A]);
