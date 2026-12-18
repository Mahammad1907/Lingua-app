// V2 L1 “Hazırla” (Faza 1, u6d5_c08): the things on the café counter. One place for the board (L1Prepare.tsx) and
// scripts/check-screens.cjs. Tea and water are the L1 pictures inside the app; salad and sandwich are downloaded with
// Bölmə 6 (remoteImageFiles.ts) and wait for the owner's pictures (SEKIL_SORGUSU_FAZA0.md Əlavə 4) — until then the
// board shows the item's name without a picture (no drawn stand-in, AGENTS 24).
/** `w`: the thing's width as a share of the Kafe işçisi's picture width, sized by his hands like L1's items (a saucer
 *  0.31, a glass 0.20; the salad bowl and the sandwich plate are asked as saucer-sized). `ratio`: height ÷ width. */
export const PREP_ART = {
  salad: { az: 'salat', remote: 'salad_bowl', ratio: 1, w: 0.31 },
  sandwich: { az: 'sendviç', remote: 'sandwich_plate', ratio: 1, w: 0.31 },
  tea: { az: 'çay', src: require('../../../assets/screens/l1/tea_cup.webp'), ratio: 320 / 276, w: 0.31 },
  water: { az: 'su', src: require('../../../assets/screens/l1/water_glass.webp'), ratio: 298 / 320, w: 0.2 },
} as const;
export type PrepItem = keyof typeof PREP_ART;
/** The one who stands behind the counter and asks “Anything else?”: the Kafe işçisi (the apron man; giveArt.ts). */
export const PREP_SERVER = 'cafeman' as const;
