// V2 L1 “Fərqi eşit” / “Son qərar” (Faza 2, package A; pilots u2d3a_c12, u2d1a_c05, CODEX_MUZAKIRE_L1_ferq_qerar.md): the
// line is heard in the lesson's own AudioPanel (as the old card), and the learner taps the place it names on a real picture:
// a train car (train_3cars) or a lift button (lift_interior); Bölmə 2 (Faza 4): a gym locker, an airport gate, a
// numbered mat (bg_gym_lockers, bg_airport_board, mats_numbered_blank_4). Built from approved parts only (AGENTS 24, 28.5): the HD
// picture, and over it UI only — a letter or number badge on the blank plate / button, the pick ring and the result colours
// (purple picked, green right, red wrong, the right one shown after a practice miss). Nothing English is shown on it.
import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../../AppText';
import type { HotSpot, Hotspots } from '../../../data/designLessonTypes';
import { ART_MIN, useArtFit, useArtLayout } from '../fit';
import GlowLine from '../GlowLine';
import { SpeedPill } from '../parts';
import { SoundButton } from '../TaskScreens';
import { Tick } from './L1Boards';
import { tapHaptic } from '../parts';
import { d, font, layout, overlay } from '../theme';

const ART = {
  train_3cars: require('../../../../assets/art/props/train_3cars.webp'),
  lift_interior: require('../../../../assets/art/places/lift_interior.webp'),
  bg_gym_lockers: require('../../../../assets/art/places/bg_gym_lockers.webp'),
  bg_airport_board: require('../../../../assets/art/places/bg_airport_board.webp'),
  mats_numbered_blank_4: require('../../../../assets/art/places/mats_numbered_blank_4.webp'),
} as const;
/** Each picture: its ratio (w/h), how wide it is drawn against the card (zoom), the point kept in view (fx, fy), the
 *  card's height at art 1 and its smallest. The train is shown whole (a prop, its own ground shadow); the lift is a
 *  close camera on its button panel. Measured on the files (19 Dec 2026).
 *  Pilot review (owner via Codex, 19 Dec 2026: large empty space): the train is bound by the card's width (the file is
 *  trimmed to the train, 1518 px, ~2.2× the pixels it needs) — its side margin is cut to 6 pt, the most the round corners
 *  allow without clipping the wheels (measured on the alpha). The lift comes closer (zoom 1.4: at 430 pt and density 2 it
 *  draws 546 pt = 1092 px from 1024, ≤1.07×) so its buttons are ~34 pt with ≥45 pt between them, and the card grows
 *  into the free height (L1.qerar in SCENE_SCREENS) — only more of the picture is seen, its scale does not change.
 *  Owner (19 Dec 2026): the train card spans the screen edge to edge (it steps out of the lesson's side margin,
 *  layout.side; square corners, as a band) — the existing file, no new picture: at 430 pt it draws ~418 pt from
 *  1518 px (≥3.6 px/pt), so the picture's quality allows it on every phone. */
const VIEW: Record<Hotspots['art'], { ratio: number; zoom: number; fx: number; fy: number; h: number; min: number; pad: number }> = {
  train_3cars: { ratio: 1518 / 299, zoom: 1, fx: .5, fy: .5, h: 150, min: 110, pad: 6 },
  lift_interior: { ratio: 1024 / 1536, zoom: 1.4, fx: 1, fy: .40, h: 270, min: 180, pad: 0 },
  // Faza 4 G3 (19 Dec 2026): Bölmə 2's pictures, measured on the files. The lockers and the gates are a camera on their
  // row (fy = the row's middle), the picture as wide as the card; the mats are shown whole, as the train.
  bg_gym_lockers: { ratio: 1024 / 1536, zoom: 1, fx: .5, fy: .475, h: 270, min: 230, pad: 0 },
  bg_airport_board: { ratio: 1024 / 1536, zoom: 1, fx: .59, fy: .56, h: 270, min: 200, pad: 0 },
  mats_numbered_blank_4: { ratio: 1024 / 768, zoom: 1, fx: .5, fy: .5, h: 240, min: 150, pad: 6 },
};
/** Pictures shown whole under the sound strip, as a light band across the screen (a prop / a floor seen from above). */
const WHOLE: readonly Hotspots['art'][] = ['train_3cars', 'mats_numbered_blank_4'];
/** The smallest tap area (pt) of a lift button; the hit grows by hitSlop, never past half the gap to the next button. */
const TAP_MIN = 44;
/** Room (pt) kept above the lift's top button and under its bottom one. */
const COL_MARGIN = 8;

export function SpotBoard({ spots: hs, value, shown, onPick, mark, rightMark, disabled, playing, heard, onPlay, rate, onRate }: {
  spots: Hotspots; value: string; /** Options still on (Kömək narrows). */ shown: string[];
  onPick: (o: string) => void; mark?: 'correct' | 'wrong'; /** Shown as right (practice). */ rightMark?: string; disabled?: boolean;
  /** The heard line's ▶ (the lesson's AudioPanel is not shown: the sound is part of the picture). */
  playing: boolean; heard: boolean; onPlay: () => void; rate: number; onRate: () => void;
}) {
  const art = useArtFit(); const onArt = useArtLayout();
  const [w, setW] = useState(0);
  const v = VIEW[hs.art];
  const whole = WHOLE.includes(hs.art);
  // The train is a wide prop shown whole: the card is as tall as the sound strip and the train under it (no empty band);
  // the lift is a picture that shrinks with the card (art).
  const H = whole && w > 0 ? Math.round(TRAIN_TOP + Math.min((w - v.pad * 2) / v.ratio,
    // The mats (a tall band at full width) are bound by the card's height too; the train is always as wide as the card.
    hs.art === 'train_3cars' ? Infinity : Math.max(v.min, v.h * Math.max(art, ART_MIN))) + v.pad)
    : Math.max(v.min, Math.round(v.h * Math.max(art, ART_MIN)));
  // The picture: as wide as the card (zoom) or, for the train, as wide as fits its height; placed so (fx, fy) stays in view.
  const inner = Math.max(0, w - v.pad * 2);
  // The lift's button column (top of the first to bottom of the last, as a part of the picture's height) must stay
  // whole in the card: when the card is low (fitting shrinks art), the camera steps back (zoom down) instead of cutting
  // the top and bottom buttons (Opus review, 19 Dec 2026).
  const colTop = Math.min(...hs.spots.map(sp => sp.y - sp.h / 2)); const colBot = Math.max(...hs.spots.map(sp => sp.y + sp.h / 2));
  const zoom = whole || w <= 0 ? v.zoom
    : Math.max(1, Math.min(v.zoom, (H - COL_MARGIN * 2) * v.ratio / (Math.max(.01, colBot - colTop) * w)));
  const imgW = whole ? Math.min(inner, (H - (hs.art === 'train_3cars' ? v.pad : TRAIN_TOP) - v.pad) * v.ratio) : w * zoom;
  const imgH = imgW / v.ratio;
  const left = whole ? (w - imgW) / 2 : Math.min(0, Math.max(w - imgW, w / 2 - v.fx * imgW));
  const top = whole ? H - v.pad - imgH : Math.min(0, Math.max(H - imgH, H / 2 - v.fy * imgH));
  const at = (sp: HotSpot) => ({ x: left + sp.x * imgW, y: top + sp.y * imgH, w: sp.w * imgW, h: sp.h * imgH });
  // Lift buttons: the hit reaches TAP_MIN, but stays inside half the gap between two buttons (no overlapping hits).
  const ys = hs.spots.map(sp => sp.y).sort((a, b) => a - b);
  const gap = ys.length > 1 ? Math.min(...ys.slice(1).map((y, i) => y - ys[i])) * imgH : TAP_MIN;
  const slop = Math.max(0, Math.min((TAP_MIN - (hs.spots[0]?.w ?? 0) * imgW) / 2, (gap - (hs.spots[0]?.h ?? 0) * imgH) / 2));
  return <View onLayout={e => { onArt?.(e); setW(e.nativeEvent.layout.width); }} style={[st.card, whole && st.band, { height: H }]}>
    {w > 0 ? <Image source={ART[hs.art]} style={{ position: 'absolute', left, top, width: imgW, height: imgH }} contentFit="fill" accessible={false} /> : null}
    {w > 0 ? hs.spots.map(sp => {
      const r = at(sp); const off = !shown.includes(sp.option); const on = value === sp.option;
      const ring = on ? (mark === 'correct' ? d.green : mark === 'wrong' ? d.red : d.purple) : rightMark === sp.option ? d.green : undefined;
      const round = hs.art === 'lift_interior';
      const b = sp.badge ? { x: left + sp.badge[0] * imgW, y: top + sp.badge[1] * imgH } : { x: r.x, y: r.y };
      const size = round ? r.w : 30;
      return <View key={sp.option} pointerEvents="box-none" style={StyleSheet.absoluteFill}>
        <Pressable accessibilityRole="radio" accessibilityLabel={`${hs.unit} ${sp.option}`} accessibilityState={{ selected: on, disabled: disabled || off }}
          disabled={disabled || off} hitSlop={round ? slop : 0} onPress={() => { tapHaptic(); onPick(sp.option); }}
          style={[st.hit, { left: r.x - r.w / 2, top: r.y - r.h / 2, width: r.w, height: r.h, borderRadius: round ? r.w / 2 : 14 },
            ring && { borderColor: ring, borderWidth: 3 }, on && !mark && st.glow]} />
        <View pointerEvents="none" style={[st.badge, { left: b.x - size / 2, top: b.y - size / 2, width: size, height: size, borderRadius: size / 2 },
          round ? st.onButton : st.onPlate, on && { backgroundColor: ring ?? d.purple, borderColor: ring ?? d.purple }, off && st.off]}>
          <Text style={[st.badgeText, { fontSize: Math.round(size * .55), lineHeight: Math.round(size * .7) }, on && { color: d.surface }]}>{sp.option}</Text>
        </View>
      </View>;
    }) : null}
    {/* The sound strip: ▶, the sound line, ✓ when heard, the speed — over the sky above the train, beside the lift's panel. */}
    {w > 0 ? <View style={[st.strip, hs.art === 'lift_interior' ? { bottom: 8, left: 8, right: w - (left + PANEL_X * imgW) + 8 } : whole ? { top: 8, left: layout.side, right: layout.side } : { bottom: 8, left: 8, right: 8 }]}>
      <SoundButton size={36} playing={playing} label="Dinlə" onPress={onPlay} />
      <View style={{ flex: 1, minWidth: 0 }}><GlowLine active={playing} rate={rate} height={26} /></View>
      {heard ? <Tick /> : null}
      <SpeedPill rate={rate} onRate={onRate} />
    </View> : null}
  </View>;
}
/** The train's top under the sound strip (8 + 46 + the letters' half badge above the plates). */
const TRAIN_TOP = 8 + 46 + 18;
/** The lift's button panel starts here (part of the picture's width): the sound strip stays left of it. */
const PANEL_X = .855;

const st = StyleSheet.create({
  card: { borderRadius: 24, overflow: 'hidden', backgroundColor: d.ink },
  /** The train: a light band across the whole screen (out of the lesson's side margin; no round corners at the edges). */
  band: { backgroundColor: d.purpleTint, marginHorizontal: -layout.side, borderRadius: 0 },
  hit: { position: 'absolute', borderWidth: 0, borderColor: 'transparent' },
  glow: { shadowColor: d.purple, shadowOpacity: .45, shadowRadius: 10 },
  badge: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  onPlate: { backgroundColor: d.surface, borderWidth: 2, borderColor: d.purple },
  onButton: { backgroundColor: 'transparent' },
  off: { opacity: .3 },
  strip: { position: 'absolute', height: 46, borderRadius: 23, backgroundColor: overlay.label, flexDirection: 'row', alignItems: 'center', gap: 8, paddingLeft: 5, paddingRight: 5 },
  badgeText: { color: d.purple, textAlign: 'center', ...font.extrabold },
});
