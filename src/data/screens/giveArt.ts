// V2 L1 “Kimə?” people (pilot d4_c05): who each picture is and the one voice that picture speaks with (AGENTS 22 — a
// face never speaks in another person's voice), and which pictures have a “talk” pose for the reaction after a right
// answer (only those can be the target). One place for L1Boards.tsx and scripts/check-screens.cjs (Opus L1 review).
export const GIVE_ART_VOICE = { cafeman: 'strangerM', bun: 'strangerF', ilora: 'girl', lamir: 'boy' } as const;
export type GiveArt = keyof typeof GIVE_ART_VOICE;
export const GIVE_TALK_ART = ['bun', 'lamir'] as const satisfies readonly GiveArt[];
