// Made by scripts/build-table-art.py — do not edit by hand.
// The V2 L1 “Kimə?” pictures: each person at the table (the whole canvas, so all are drawn at one pixel scale) and
// the “Thanks!” mouth laid over it (x, y, w, h: fractions of the person’s picture), and the places.
import type { GiveArt } from './giveArt';

export interface ArtLayer { src: number; x: number; y: number; w: number; h: number }
/** Every person’s picture is 467×700 (the waiter 700×1050, the same 2:3 canvas): width ÷ height, and the smallest
  *  height in pixels (for the sharpness rule, fit.ts PX_TARGET). */
export const TABLE_RATIO = 0.6671;
export const TABLE_PX = 700;
/** `blink`: the closed eyes (cafeman, bun, glasses, curly — İlora and Lamir blink with their talking face’s layers);
 *  `listen` (brows, mouth) + `listenEyes`: the listening face, shown while someone else speaks; while it blinks the
 *  closed eyes replace `listenEyes` (TalkingFace ListenLayers). No `listenEyes` (curly): his listening picture keeps
 *  the pose’s own eyes, so only `listen` shows. */
export const TABLE_ART: Record<GiveArt, { src: number; talk: ArtLayer; blink?: ArtLayer; listen?: ArtLayer; listenEyes?: ArtLayer }> = {
  cafeman: { src: require('../../../assets/screens/l1/table_cafeman.webp'), talk: { src: require('../../../assets/screens/l1/table_cafeman_talk.webp'), x: 0.4214, y: 0.3143, w: 0.1829, h: 0.0552 }, blink: { src: require('../../../assets/screens/l1/table_cafeman_blink.webp'), x: 0.3814, y: 0.2219, w: 0.2557, h: 0.0657 }, listen: { src: require('../../../assets/screens/l1/table_cafeman_listen.webp'), x: 0.3571, y: 0.1705, w: 0.3014, h: 0.1829 }, listenEyes: { src: require('../../../assets/screens/l1/table_cafeman_listen_eyes.webp'), x: 0.3914, y: 0.2229, w: 0.2343, h: 0.0638 } },
  bun: { src: require('../../../assets/screens/l1/table_bun.webp'), talk: { src: require('../../../assets/screens/l1/table_bun_talk.webp'), x: 0.4454, y: 0.3357, w: 0.1392, h: 0.04 }, blink: { src: require('../../../assets/screens/l1/table_bun_blink.webp'), x: 0.349, y: 0.2271, w: 0.3191, h: 0.0714 }, listen: { src: require('../../../assets/screens/l1/table_bun_listen.webp'), x: 0.3961, y: 0.1729, w: 0.2719, h: 0.1971 }, listenEyes: { src: require('../../../assets/screens/l1/table_bun_listen_eyes.webp'), x: 0.349, y: 0.2271, w: 0.3191, h: 0.0714 } },
  glasses: { src: require('../../../assets/screens/l1/table_glasses.webp'), talk: { src: require('../../../assets/screens/l1/table_glasses_talk.webp'), x: 0.4347, y: 0.33, w: 0.1392, h: 0.0457 }, blink: { src: require('../../../assets/screens/l1/table_glasses_blink.webp'), x: 0.3576, y: 0.2314, w: 0.2934, h: 0.0629 }, listen: { src: require('../../../assets/screens/l1/table_glasses_listen.webp'), x: 0.3983, y: 0.1786, w: 0.257, h: 0.1871 }, listenEyes: { src: require('../../../assets/screens/l1/table_glasses_listen_eyes.webp'), x: 0.3597, y: 0.23, w: 0.2955, h: 0.0643 } },
  ilora: { src: require('../../../assets/screens/l1/table_ilora.webp'), talk: { src: require('../../../assets/characters/talk/ilora/A.webp'), x: 0.4316, y: 0.3242, w: 0.1812, h: 0.0875 }, listen: { src: require('../../../assets/screens/l1/table_ilora_listen.webp'), x: 0.3512, y: 0.1814, w: 0.3319, h: 0.1914 }, listenEyes: { src: require('../../../assets/screens/l1/table_ilora_listen_eyes.webp'), x: 0.3426, y: 0.2286, w: 0.3469, h: 0.07 } },
  lamir: { src: require('../../../assets/screens/l1/table_lamir.webp'), talk: { src: require('../../../assets/characters/talk/lamir/A.webp'), x: 0.4258, y: 0.3229, w: 0.1775, h: 0.085 }, listen: { src: require('../../../assets/screens/l1/table_lamir_listen.webp'), x: 0.3597, y: 0.1757, w: 0.3105, h: 0.1914 }, listenEyes: { src: require('../../../assets/screens/l1/table_lamir_listen_eyes.webp'), x: 0.3876, y: 0.23, w: 0.2527, h: 0.0729 } },
  curly: { src: require('../../../assets/screens/l1/table_curly.webp'), talk: { src: require('../../../assets/screens/l1/table_curly_talk.webp'), x: 0.4368, y: 0.3257, w: 0.1328, h: 0.0414 }, blink: { src: require('../../../assets/screens/l1/table_curly_blink.webp'), x: 0.3833, y: 0.2271, w: 0.2291, h: 0.06 }, listen: { src: require('../../../assets/screens/l1/table_curly_listen.webp'), x: 0.349, y: 0.1771, w: 0.2998, h: 0.1743 } },
};
export const TABLE_PLACE = {
  course: require('../../../assets/screens/l1/bg_course_lounge.webp'),
  cafe: require('../../../assets/screens/l1/bg_cafe_counter.webp'),
  office: require('../../../assets/screens/l1/bg_office.webp'),
};

// Faza 0 props (owner, 18 Dec 2026; shared library assets/art, any course): pictures and the numbers they are placed by.
/** N1 the table’s near part, 768×329: drawn as wide as the scene. `edge`: the row (px) of its top edge’s highest
 *  point; `dip`: how far (px) the edge lies under that point at 33 even steps from the left side to the right. */
export const TABLE_FRONT = { src: require('../../../assets/art/props/table_front_wood.webp'), w: 768, h: 329, edge: 4.7, dip: [23.5, 20.6, 17.6, 15.2, 12.9, 10.9, 8.9, 7.2, 5.7, 4.4, 3.3, 2.3, 1.4, 0.8, 0.4, 0.1, 0.0, 0.1, 0.6, 0.9, 1.6, 2.6, 3.4, 4.5, 5.8, 7.4, 9.2, 11.0, 13.4, 15.6, 18.1, 20.8, 23.8] };
/** N3 the learner’s plate (384×89). */
export const TRAY_PLATE = { src: require('../../../assets/art/props/tray_plate.webp'), ratio: 0.2318 };
/** R1: N4 the cork board, N7 the desk, N5 the doorway, N6 the blank name badge (height ÷ width), N8 the phone’s body in
 *  three parts (px of the drawing, `w` wide: the caps’ heights, the side and the screen’s top/bottom border, its corner). */
export const R1_PROPS = {
  cork: require('../../../assets/art/places/corkboard.webp'),
  desk: require('../../../assets/art/places/desk_top_wood.webp'),
  door: require('../../../assets/art/places/doorway_night.webp'),
  badge: require('../../../assets/art/props/name_tag_blank.webp'), badgeRatio: 0.6528,
  phone: { top: require('../../../assets/art/props/phone_frame_top.webp'), mid: require('../../../assets/art/props/phone_frame_mid.webp'), bot: require('../../../assets/art/props/phone_frame_bot.webp'),
    w: 949, topH: 201, botH: 187, side: 56, inTop: 71, inBot: 67, radius: 93 },
};
