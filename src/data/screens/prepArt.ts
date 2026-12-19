// V2 L1 “Hazırla” (Faza 1, u6d5_c08): the things on the café counter. One place for the board (L1Prepare.tsx) and
// scripts/check-screens.cjs. Tea and water are the L1 pictures inside the app; salad and sandwich are downloaded with
// Bölmə 6 (remoteImageFiles.ts; the owner's pictures, 19 Dec 2026, made by scripts/build-ask-art.py) — a picture not on
// the phone leaves the item's name alone (no drawn stand-in, AGENTS 24).
/** `w`: the thing's width as a share of the Kafe işçisi's picture width, sized by his hands like L1's items (a saucer
 *  0.31 ≈ 15 cm, a glass 0.20). The owner (19 Dec 2026): natural sizes to each other — the salad bowl a little wider than
 *  the saucer (≈ 17–18 cm: 0.36), the sandwich's small plate wider still (≈ 19–20 cm: 0.40). `ratio`: height ÷ width
 *  (the built pictures: salad_bowl 300×250, sandwich_plate 300×223). */
export const PREP_ART = {
  salad: { az: 'salat', remote: 'salad_bowl', ratio: 250 / 300, w: 0.36 },
  sandwich: { az: 'sendviç', remote: 'sandwich_plate', ratio: 223 / 300, w: 0.4 },
  tea: { az: 'çay', src: require('../../../assets/screens/l1/tea_cup.webp'), ratio: 320 / 276, w: 0.31 },
  water: { az: 'su', src: require('../../../assets/screens/l1/water_glass.webp'), ratio: 298 / 320, w: 0.2 },
} as const;
export type PrepItem = keyof typeof PREP_ART;
/** The one who stands behind the counter and asks “Anything else?”: the Kafe işçisi (the apron man; giveArt.ts). */
export const PREP_SERVER = 'cafeman' as const;
