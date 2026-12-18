// The table in front of the people (visual audit B, owner 17 Dec 2026), shared by the V2 scenes: L1 “Kimə?” (three people
// round it), S1 “Danış” (the partner across it), S2 “Soruş və et” (items on it) and S3 “Mini dialoq” (the waiter).
// The wood is the owner's drawing (N1 table_front_wood, 18 Dec 2026, AGENTS 24 — no code-drawn furniture): its middle half,
// drawn as wide as the scene (scripts/build-table-art.py TABLE_X). The code only places it and casts its soft shade above
// the edge; the edge's shape is the drawing's own, measured (TABLE_FRONT.dip), so the people's hands rest exactly on it.
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { TABLE_FRONT } from '../../../data/screens/tableArt';
import { scene } from '../theme';

/** The soft shade the table casts above its edge (on the hands behind it), drawn in SHADE_STEPS steps. */
const SHADE = 12, SHADE_STEPS = 6;
/** `top`: how far above the scene's bottom the edge's highest point stands; `scale`: pt per pixel of the drawing;
 *  `dip(x)`: how far (pt) the edge lies under its highest point at x (0…w). */
export type Table = { top: number; scale: number; dip: (x: number) => number };
/** The table for a scene `w` wide whose top edge stands `top` above the scene's bottom. The drawing keeps its own shape
 *  (pt per pixel = w ÷ its width); only when the wood under the edge is shorter than `top` (a very tall table band) is it
 *  stretched down, and the edge's dip with it. */
export function tableShape(w: number, top: number): Table {
  const T = TABLE_FRONT, n = T.dip.length - 1;
  // Across, the drawing is always the scene's width; down, the same pt per pixel unless that is too short.
  const scale = Math.max(w / T.w, (top + 2) / Math.max(1, T.h - T.edge));
  return {
    top, scale,
    dip: x => {
      const f = Math.min(n, Math.max(0, (x / Math.max(1, w)) * n)), i = Math.min(n - 1, Math.floor(f));
      return (T.dip[i] + (T.dip[i + 1] - T.dip[i]) * (f - i)) * scale;
    },
  };
}

/** The table's near part: the drawing as wide as the scene, its edge's highest point `top` above the bottom, and above
 *  the edge the soft shade it casts on the people behind (their hands), following the edge's own shape. */
export function TableFront({ w, table }: { w: number; table: Table }) {
  if (w <= 0) return null;
  const T = TABLE_FRONT, H = table.top + SHADE;
  const imgH = T.h * table.scale, imgTop = SHADE - T.edge * table.scale;
  const steps = 24;
  const edge = (lift: number) => Array.from({ length: steps + 1 }, (_, k) => {
    const x = (k / steps) * w;
    return `${k ? 'L' : 'M'}${x.toFixed(1)} ${(SHADE + table.dip(x) - lift).toFixed(1)}`;
  }).join(' ');
  const body = (lift: number) => `${edge(lift)} L${w} ${H} L0 ${H} Z`;
  return <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[t.table, { width: w, height: H }]}>
    {/* The shade follows the edge (review 17 Dec: a straight gradient left a hard band at the sides): the edge's own
        shape, raised in SHADE_STEPS steps, each a little more of the shade — densest right at the wood. */}
    <Svg width={w} height={H} style={StyleSheet.absoluteFill}>
      {Array.from({ length: SHADE_STEPS }, (_, k) => <Path key={k} d={body(SHADE * (1 - k / SHADE_STEPS))} fill={scene.tableShade} fillOpacity={0.24 / SHADE_STEPS} />)}
    </Svg>
    <Image source={T.src} style={{ position: 'absolute', left: 0, top: imgTop, width: w, height: imgH }} contentFit="fill" accessible={false} />
  </View>;
}

const t = StyleSheet.create({
  table: { position: 'absolute', left: 0, bottom: 0, overflow: 'hidden' },
});

/** The outer ends of a seated pose's hands (fractions of its width; measured on the table poses' bottom rows,
 *  17–18 Dec 2026: 0.07–0.93 the widest, the waiter). */
export const HANDS_X: readonly [number, number] = [0.07, 0.93];
/** The table for a pose whose fingertips are `top` above the scene's bottom, spanning x0…x1 (pt): the edge passes through
 *  the fingertips where it lies lowest (the hand nearer the scene's side), so no finger hangs over the wood; nearer the
 *  middle the edge stands a little higher and covers the fingertips by that much — on the table, never in the air. */
export function tableUnder(w: number, top: number, x0: number, x1: number): Table {
  const flat = tableShape(w, top);
  return tableShape(w, top + Math.max(flat.dip(x0), flat.dip(x1)));
}
