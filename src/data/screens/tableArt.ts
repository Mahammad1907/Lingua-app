// Made by scripts/build-table-art.py — do not edit by hand.
// The V2 L1 “Kimə?” pictures: each person at the table (the whole canvas, so all are drawn at one pixel scale) and
// the “Thanks!” mouth laid over it (x, y, w, h: fractions of the person’s picture), and the places.
import type { GiveArt } from './giveArt';

export interface ArtLayer { src: number; x: number; y: number; w: number; h: number }
/** Every person’s picture is 467×700: width ÷ height, and the height in pixels (for the sharpness rule, fit.ts PX_TARGET). */
export const TABLE_RATIO = 0.6671;
export const TABLE_PX = 700;
export const TABLE_ART: Record<GiveArt, { src: number; talk: ArtLayer }> = {
  cafeman: { src: require('../../../assets/screens/l1/table_cafeman.webp'), talk: { src: require('../../../assets/screens/l1/table_cafeman_talk.webp'), x: 0.4218, y: 0.3143, w: 0.182, h: 0.0557 } },
  bun: { src: require('../../../assets/screens/l1/table_bun.webp'), talk: { src: require('../../../assets/screens/l1/table_bun_talk.webp'), x: 0.4454, y: 0.3357, w: 0.1392, h: 0.04 } },
  ilora: { src: require('../../../assets/screens/l1/table_ilora.webp'), talk: { src: require('../../../assets/characters/talk/ilora/A.webp'), x: 0.4316, y: 0.3242, w: 0.18, h: 0.0878 } },
  lamir: { src: require('../../../assets/screens/l1/table_lamir.webp'), talk: { src: require('../../../assets/characters/talk/lamir/A.webp'), x: 0.4258, y: 0.3229, w: 0.1783, h: 0.0845 } },
};
export const TABLE_PLACE = {
  course: require('../../../assets/screens/l1/bg_course_lounge.webp'),
  cafe: require('../../../assets/screens/l1/bg_cafe_counter.webp'),
};
