// V2 R1 “Son vəziyyət” (Faza 2, package B; R1Son.tsx): the things on the counter — the existing HD pictures only
// (AGENTS 24). Tea and water are the L1 pictures inside the app; coffee, sandwich and salad are Bölmə 6's downloaded
// pictures (remoteImageFiles.ts). `w`: width as a share of the board's unit, in natural sizes to each other (as PREP_ART:
// a saucer 0.31, a glass 0.2, the salad bowl 0.36, the sandwich's plate 0.4; the coffee cup on its saucer as the tea's);
// `ratio`: height ÷ width of the picture.
export const R1_SON_ITEMS = {
  coffee: { az: 'qəhvə', remote: 'coffee_black', ratio: 260 / 300, w: 0.31 },
  tea: { az: 'çay', src: require('../../../assets/screens/l1/tea_cup.webp'), ratio: 320 / 276, w: 0.31 },
  water: { az: 'su', src: require('../../../assets/screens/l1/water_glass.webp'), ratio: 298 / 320, w: 0.2 },
  sandwich: { az: 'sendviç', remote: 'sandwich_plate', ratio: 223 / 300, w: 0.4 },
  salad: { az: 'salat', remote: 'salad_bowl', ratio: 250 / 300, w: 0.36 },
} as const;
export type SonItem = keyof typeof R1_SON_ITEMS;
