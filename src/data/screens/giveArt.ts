// V2 L1 “Kimə?” people (pilot d4_c05): who each picture is and the one voice that picture speaks with (AGENTS 22 — a
// face never speaks in another person's voice), and which pictures have a “talk” pose for the reaction after a right
// answer (only those can be the target). One place for L1Boards.tsx and scripts/check-screens.cjs (Opus L1 review).
export const GIVE_ART_VOICE = { cafeman: 'strangerM', bun: 'strangerF', ilora: 'girl', lamir: 'boy' } as const;
export type GiveArt = keyof typeof GIVE_ART_VOICE;
export const GIVE_TALK_ART = ['bun', 'lamir'] as const satisfies readonly GiveArt[];
/** The talk pose's head lies this many pixels (of the neutral picture) right of where the neutral pose has it: the board
 *  moves the talk picture back by it, so the reaction never makes the person jump (owner, 17 Dec 2026). Measured, never
 *  typed by eye: python3 scripts/measure-talk-poses.py (check-screens compares). */
export const GIVE_TALK_SHIFT: Record<(typeof GIVE_TALK_ART)[number], number> = { bun: 1, lamir: -36 };
