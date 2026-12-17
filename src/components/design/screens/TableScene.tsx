// The table in front of the people (visual audit B, owner 17 Dec 2026), shared by the V2 scenes: L1 “Kimə?” (three people
// round it), S1 “Danış” (the partner across it) and S2 “Soruş və et” (items on it). Moved here from L1Boards unchanged.
// The near edge of a wide ellipse (TABLE_OVER of the width past each side, radius TABLE_RY up and down): an almost
// straight edge, because the people's hands rest on it (Paket 2 HD poses, 17 Dec 2026) — measured: from the middle to the
// scene's side it drops TABLE_RY × 0.10 = 2.4 pt, so the table never covers a hand by more than that.
import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { scene } from '../theme';

export const TABLE_OVER = 0.6, TABLE_RY = 24;
/** The soft shade the table casts above its edge (on the hands behind it), drawn in SHADE_STEPS steps. */
const SHADE = 12, SHADE_STEPS = 6;
export type Table = { top: number; over: number; rx: number; dip: (x: number) => number };
/** The table for a scene `w` wide whose top edge stands `top` above the scene's bottom; `dip(x)`: how far the edge lies
 *  under its highest point at x. */
export function tableShape(w: number, top: number): Table {
  const over = w * TABLE_OVER, rx = w / 2 + over;
  return { top, over, rx, dip: x => { const k = (x - w / 2) / Math.max(1, rx); return TABLE_RY * (1 - Math.sqrt(Math.max(0, 1 - k * k))); } };
}

/** The table's near part: a light-to-dark wood top with a fine grain (arcs along its edge), its rim, and above the
 *  edge the soft shade it casts on the people behind (their hands). The edge is the top of an ellipse as wide as the
 *  drawing; below it the wood runs straight down to the scene's bottom. */
export function TableFront({ w, table }: { w: number; table: Table }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  if (w <= 0) return null;
  const W = w + 2 * table.over, H = table.top + SHADE, rx = W / 2, cy = SHADE + TABLE_RY;
  const arc = (y: number, ry = TABLE_RY) => `M0 ${y} A${rx} ${ry} 0 0 1 ${W} ${y}`;
  const body = (y: number) => `${arc(y)} L${W} ${H} L0 ${H} Z`;
  return <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[t.table, { left: -table.over, width: W, height: H }]}>
    <Svg width={W} height={H}>
      <Defs>
        <LinearGradient id={`w${id}`} x1="0" y1={SHADE} x2="0" y2={H} gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor={scene.tableLight} /><Stop offset="0.45" stopColor={scene.tableMid} /><Stop offset="1" stopColor={scene.tableDark} />
        </LinearGradient>
      </Defs>
      {/* The shade follows the edge (review 17 Dec: a straight gradient left a hard band at the sides): the edge's own
          shape, raised in SHADE_STEPS steps, each a little more of the shade — densest right at the wood. */}
      {Array.from({ length: SHADE_STEPS }, (_, k) => <Path key={k} d={body(cy - SHADE * (1 - k / SHADE_STEPS))} fill={scene.tableShade} fillOpacity={0.24 / SHADE_STEPS} />)}
      <Path d={body(cy)} fill={`url(#w${id})`} />
      {/* Grain: arcs further down the top, each a little flatter (nearer the eye). */}
      {[0.12, 0.3, 0.52, 0.76].map(k => <Path key={k} d={arc(cy + k * (table.top - TABLE_RY), TABLE_RY * (1 - k))} fill="none"
        stroke={scene.tableDark} strokeOpacity={0.22} strokeWidth={1} />)}
      <Path d={arc(cy)} fill="none" stroke={scene.tableRim} strokeWidth={3} />
    </Svg>
  </View>;
}

const t = StyleSheet.create({
  table: { position: 'absolute', bottom: 0 },
});
