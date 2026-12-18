// Made by scripts/build-ask-art.py — do not edit by hand.
// V2 S2 “Soruş və hazırla”: the approved illustrations (props_coffee.webp crops, the L1 tea cup) and the points the
// effects need, as fractions of each picture: the drink’s surface (centre x, y; radii rx, ry), the spout, the opening.
// `src`: { remote: id } is a picture downloaded with the unit (src/data/remoteImageFiles.ts); anything else is a picture
// inside the app (its require()).

export type ArtSrc = number | { remote: string };
export interface DrinkArt { src: ArtSrc; /** with the thing added (milk), the same box */ mixed?: ArtSrc; ratio: number; surface: { x: number; y: number; rx: number; ry: number } }
export const ASK_CUP: Record<'coffee' | 'tea', DrinkArt> = {
  coffee: { src: { remote: 'coffee_black' }, mixed: { remote: 'coffee_milk' }, ratio: 1.1538, surface: { x: 0.4798, y: 0.2713, rx: 0.2825, ry: 0.1628 } },
  tea: { src: require('../../../assets/screens/l1/tea_cup.webp'), ratio: 0.8625, surface: { x: 0.4638, y: 0.4562, rx: 0.3333, ry: 0.0813 } },
};
/** The thing to add; `lip`: where it pours from (the jug’s spout, the bowl’s opening). */
export const ASK_ADD: Record<'milk' | 'sugar', { src: ArtSrc; ratio: number; lip: { x: number; y: number } }> = {
  milk: { src: { remote: 'milk_jug' }, ratio: 1.0601, lip: { x: 0.0054, y: 0.1124 } },
  sugar: { src: { remote: 'sugar_bowl' }, ratio: 0.9934, lip: { x: 0.5882, y: 0.4835 } },
};
/** The sugar cube that falls from the bowl into the tea (width ÷ height). */
export const ASK_CUBE = { src: { remote: 'sugar_cube' } as ArtSrc, ratio: 0.9057 };
/** A layer over a table pose (fractions of the pose): `talk` the open mouth, `blink` the closed eyes, `listen` the listening brows + mouth, `listenEyes` the listening eyes. */
export interface PoseLayer { src: ArtSrc; x: number; y: number; w: number; h: number }
/** Table poses made for S2 (the scale of tableArt.ts; cut at the fingertips, so `ratio` is the pose’s own width ÷ height): Tessa’s (the owner’s pictures, 18 Dec 2026). */
export const ASK_POSE: Partial<Record<'F', { src: ArtSrc; ratio: number; talk: PoseLayer; blink: PoseLayer; listen?: PoseLayer; listenEyes?: PoseLayer }>> = { F: { src: { remote: 'table_tessa' }, ratio: 0.6939, talk: { src: { remote: 'table_tessa_talk' }, x: 0.454, y: 0.3328, w: 0.1285, h: 0.055 }, blink: { src: { remote: 'table_tessa_blink' }, x: 0.3812, y: 0.2481, w: 0.2869, h: 0.0594 }, listen: { src: { remote: 'table_tessa_listen' }, x: 0.3876, y: 0.211, w: 0.2591, h: 0.156 }, listenEyes: { src: { remote: 'table_tessa_listen_eyes' }, x: 0.4047, y: 0.2481, w: 0.2248, h: 0.0594 } } };
