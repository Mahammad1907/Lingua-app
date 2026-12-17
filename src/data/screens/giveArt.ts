// V2 L1 “Kimə?” people (pilot d4_c05): who each picture is and the one voice that picture speaks with (AGENTS 22 — a
// face never speaks in another person's voice), and which pictures can say “Thanks!” after a right answer (only those
// can be the target). One place for L1Boards.tsx and scripts/check-screens.cjs (Opus L1 review).
export const GIVE_ART_VOICE = { cafeman: 'strangerM', bun: 'strangerF', ilora: 'girl', lamir: 'boy' } as const;
export type GiveArt = keyof typeof GIVE_ART_VOICE;
/** Every table picture has its “Thanks!” mouth, laid over the same picture (scripts/build-table-art.py, tableArt.ts):
 *  no second pose, so nobody jumps (owner, 17 Dec 2026). */
export const GIVE_TALK_ART = ['cafeman', 'bun', 'ilora', 'lamir'] as const satisfies readonly GiveArt[];
