// Made by scripts/build-talking-faces.py — do not edit by hand.
// The talking face (src/components/design/TalkingFace.tsx): a calm head-and-shoulders picture and the layers laid over
// it — mouth shapes (lipSync.ts letters), closed eyes, smile. x, y, w, h are fractions of the base picture.
export interface FaceLayer { src: number; x: number; y: number; w: number; h: number }
export type FaceLayerName = 'B' | 'A' | 'E' | 'O' | 'F' | 'blink' | 'smile';
export type FaceSet = { base: number } & Record<FaceLayerName, FaceLayer>;

export const TALKING_FACES: Record<'G' | 'B' | 'F', FaceSet> = {
  G: {
    base: require('../../assets/characters/talk/ilora/base.webp'),
    B: { src: require('../../assets/characters/talk/ilora/B.webp'), x: 0.4316, y: 0.4863, w: 0.1812, h: 0.1313 },
    A: { src: require('../../assets/characters/talk/ilora/A.webp'), x: 0.4316, y: 0.4863, w: 0.1812, h: 0.1313 },
    E: { src: require('../../assets/characters/talk/ilora/E.webp'), x: 0.4316, y: 0.4863, w: 0.1812, h: 0.1313 },
    O: { src: require('../../assets/characters/talk/ilora/O.webp'), x: 0.4316, y: 0.4863, w: 0.1812, h: 0.1313 },
    F: { src: require('../../assets/characters/talk/ilora/F.webp'), x: 0.4316, y: 0.4863, w: 0.1812, h: 0.1313 },
    blink: { src: require('../../assets/characters/talk/ilora/blink.webp'), x: 0.335, y: 0.3369, w: 0.365, h: 0.1187 },
    smile: { src: require('../../assets/characters/talk/ilora/smile.webp'), x: 0.373, y: 0.457, w: 0.2975, h: 0.21 },
  },
  B: {
    base: require('../../assets/characters/talk/lamir/base.webp'),
    B: { src: require('../../assets/characters/talk/lamir/B.webp'), x: 0.4258, y: 0.4844, w: 0.1775, h: 0.1275 },
    A: { src: require('../../assets/characters/talk/lamir/A.webp'), x: 0.4258, y: 0.4844, w: 0.1775, h: 0.1275 },
    E: { src: require('../../assets/characters/talk/lamir/E.webp'), x: 0.4258, y: 0.4844, w: 0.1775, h: 0.1275 },
    O: { src: require('../../assets/characters/talk/lamir/O.webp'), x: 0.4258, y: 0.4844, w: 0.1775, h: 0.1275 },
    F: { src: require('../../assets/characters/talk/lamir/F.webp'), x: 0.4258, y: 0.4844, w: 0.1775, h: 0.1275 },
    blink: { src: require('../../assets/characters/talk/lamir/blink.webp'), x: 0.3691, y: 0.3398, w: 0.2938, h: 0.12 },
    smile: { src: require('../../assets/characters/talk/lamir/smile.webp'), x: 0.3672, y: 0.4551, w: 0.2938, h: 0.205 },
  },
  F: {
    base: require('../../assets/characters/talk/tessa/base.webp'),
    B: { src: require('../../assets/characters/talk/tessa/B.webp'), x: 0.4482, y: 0.5645, w: 0.1717, h: 0.1283 },
    A: { src: require('../../assets/characters/talk/tessa/A.webp'), x: 0.4482, y: 0.5645, w: 0.1717, h: 0.1283 },
    E: { src: require('../../assets/characters/talk/tessa/E.webp'), x: 0.4482, y: 0.5645, w: 0.1717, h: 0.1283 },
    O: { src: require('../../assets/characters/talk/tessa/O.webp'), x: 0.4482, y: 0.5645, w: 0.1717, h: 0.1283 },
    F: { src: require('../../assets/characters/talk/tessa/F.webp'), x: 0.4482, y: 0.5645, w: 0.1717, h: 0.1283 },
    blink: { src: require('../../assets/characters/talk/tessa/blink.webp'), x: 0.3555, y: 0.418, w: 0.3483, h: 0.1217 },
    smile: { src: require('../../assets/characters/talk/tessa/smile.webp'), x: 0.4424, y: 0.5645, w: 0.18, h: 0.1283 },
  },
};
