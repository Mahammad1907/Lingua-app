// Talking face pilot (16 Dec 2026, docs/ekran-v2/vizual/agiz/PLAN.md): only these tasks show the character's face
// whose mouth moves with the recorded voice (src/components/design/TalkingFace.tsx). S1 pilot = d4_c10
// (docs/ekran-v2/vizual/v3/S1_plan.md). Empty the set to switch the pilot off; add task ids after the phone test.
export const TALKING_PILOT: ReadonlySet<string> = new Set(['d4_c10']);
