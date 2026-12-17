// V2 L1 “Dinlə və et” — “Kimə?” board (pilot d4_c05, 16 Dec 2026). Mockup: docs/ekran-v2/vizual/v3/L1.html (frames
// L1_01–L1_15, CSS .lsc / .crowd / .bb / .per / .held / .dock), plan v3/L1_plan.md. Sizes and colours are the mockup's
// (theme.ts `scene` tokens); the sound button is the app's SoundButton, the sound line its GlowLine, the speed pill its
// SpeedPill. Three people sit round a table at three depths, each with a sound bubble over the head; the learner hears
// them and gives the item (tea / water) to the one the task asks for.
//  • Nothing in English before the answer: a bubble shows only ▶ and the sound line; the lines open after the check (or
//    with Kömək's “Mətni göstər”).
//  • The same sign for everyone: the speaker's bubble turns purple and the light behind them comes on; ✓ = heard. The
//    poses are all neutral before the answer (the target's “Thanks!” mouth only for the reaction after a right answer).
//  • Giving: tap a person (the item goes to them); tap the given item to put it back on the plate (Codex R1 Q9: tap is the
//    pilot's way; dragging is not built yet). One item only, so a second person simply takes it.
import { Image } from 'expo-image';
import { useEffect, useId, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Text } from '../../AppText'; // system font size capped (MAX_FONT_SCALE): the lines must fit their columns
import Svg, { Defs, Ellipse, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';
import type { ChoiceTask, GivePerson } from '../../../data/designLessonTypes';
import { TABLE_ART, TABLE_PLACE, TABLE_PX, TABLE_RATIO } from '../../../data/screens/tableArt';
import { resolveNames } from '../../../config/characters';
import { ART_MIN, PX_TARGET, useArtFit, useArtLayout } from '../fit';
import GlowLine from '../GlowLine';
import Icon from '../Icons';
import { SpeedPill, tapHaptic } from '../parts';
import { SoundButton, SoundIcon } from '../TaskScreens';
import { d, font, scene } from '../theme';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

/** The people at the table, their “Thanks!” mouths and the places: TABLE_ART / TABLE_PLACE (Paket 2/3 HD art, made by
 *  scripts/build-table-art.py). Every person's picture is the same canvas, so all are drawn at one pixel scale. */
const ITEM = {
  tea: require('../../../../assets/screens/l1/tea_cup.webp'),
  water: require('../../../../assets/screens/l1/water_glass.webp'),
};
const ITEM_RATIO = { tea: 320 / 276, water: 298 / 320 };
/** An item on the table is sized by the hands beside it (owner, 17 Dec 2026: natural sizes), as a share of the person's
 *  picture width. Measured in the 1024 px table poses: a hand is 155–270 px wide, median ≈ 190 px for a ~9 cm hand
 *  (21 px/cm); a saucer is 14 cm → 295 px, and fills 0.92 of tea_cup's width → 0.31; a glass is 7.5 cm → 158 px, and
 *  fills 0.77 of water_glass's width → 0.20. */
const ITEM_W = { tea: 0.31, water: 0.2 };
/** When the scene is too short for the whole picture (small phones), the people sit lower behind the table instead of
 *  shrinking: the hands go under its edge, whole — never half a hand. HANDS: the wrist line, 16% of the picture from the
 *  bottom (measured: bun's sleeve ends at row 1288 of 1536) + a margin; at most MAX_UNDER of the picture goes under
 *  (seen 17 Dec at 360×640: with 0.3 the heads stayed smaller than the old waist-cut poses'; 0.4 = mid-chest). */
const HANDS = 0.17, MAX_UNDER = 0.4;

/** Mockup: the columns' widths (1.08 / .92 / 1) and how far each sits back (0 / 30 / 14 px: near-left, far-middle, mid-right). */
const COLS = [1.08, 0.92, 1];
const BACK = [0, 30, 14];
/** Scene height at art 1 (mockup: about half the 360×640 screen), and the smallest that still shows faces and bubbles. */
const SCENE_H = 314;
const MIN_H = 236;
const BUBBLE = 48;
const DOCK = 80; // the plate row under the table (mockup .crowd bottom 80, .dock 62 + 8 + gap)
/** The stop label (owner, 17 Dec 2026: “Dayandır”, else “Dayan”). Measured 17 Dec: “■ Dayandır” makes the pill 102 pt, and on a
 *  360 pt phone only 86 pt lie between the plate and the scene's edge — so “Dayan”. */
const ALL_STOP = 'Dayan';

/** The table in front (visual audit B, owner 17 Dec 2026). Its top edge stands TABLE_TOP above the scene's bottom (over the
 *  plate row), DONE_TOP once the plate row has gone; a grown scene gives it TABLE_SHARE of the extra height, at most
 *  TABLE_GROW (Codex: the table must not stretch to fill the room — the rest goes to the people and the wall). The near
 *  edge of a wide ellipse (TABLE_OVER of the width past each side, radius TABLE_RY up and down): an almost straight
 *  edge, because the people's hands rest on it (Paket 2 HD poses, 17 Dec 2026) — measured: from the middle to the
 *  scene's side it drops TABLE_RY × 0.10 = 2.4 pt, so the table never covers a hand by more than that. */
const TABLE_TOP = DOCK + 12, DONE_TOP = 34, TABLE_SHARE = 0.15, TABLE_GROW = 30, TABLE_OVER = 0.6, TABLE_RY = 24;
/** How deep the people stand behind the table's edge (only the picture's straight bottom cut: the fingertips rest on the
 *  edge, all fingers seen), the soft shade above the edge, and how far an item's foot stands in from the edge. */
const SINK = 1, SHADE = 12, SHADE_STEPS = 6, ITEM_SINK = 16;
type Table = { top: number; over: number; rx: number; dip: (x: number) => number };
function tableAt(w: number, h: number, done: boolean): Table {
  const top = (done ? DONE_TOP : TABLE_TOP) + Math.min(TABLE_GROW, Math.max(0, h - SCENE_H) * TABLE_SHARE);
  const over = w * TABLE_OVER, rx = w / 2 + over;
  return { top, over, rx, dip: x => { const k = (x - w / 2) / Math.max(1, rx); return TABLE_RY * (1 - Math.sqrt(Math.max(0, 1 - k * k))); } };
}

/** The table's near part: a light-to-dark wood top with a fine grain (arcs along its edge), its rim, and above the
 *  edge the soft shade it casts on the people behind (their hands). The edge is the top of an ellipse as wide as the
 *  drawing; below it the wood runs straight down to the scene's bottom. */
function TableFront({ w, table }: { w: number; table: Table }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  if (w <= 0) return null;
  const W = w + 2 * table.over, H = table.top + SHADE, rx = W / 2, cy = SHADE + TABLE_RY;
  const arc = (y: number, ry = TABLE_RY) => `M0 ${y} A${rx} ${ry} 0 0 1 ${W} ${y}`;
  const body = (y: number) => `${arc(y)} L${W} ${H} L0 ${H} Z`;
  return <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[b.table, { left: -table.over, width: W, height: H }]}>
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

export type GiveMark = 'right'; // practice miss (L1_10): the right person outlined, the item flies to them

export function GiveBoard({ task, choice, onPick, shown, heard, speaking, onPlay, all, onAll, rate, onRate, revealed, reaction, rightMark, disabled }: {
  task: ChoiceTask & { give: NonNullable<ChoiceTask['give']> };
  /** The label of the person who has the item ('' = it is on the plate). */ choice: string;
  onPick: (label: string) => void;
  /** Kömək step 2: only these labels stay (the others go dark). */ shown: string[];
  /** Labels whose line was heard to the end (✓ on the bubble). */ heard: string[];
  /** The label whose line is playing now. */ speaking: string;
  onPlay: (p: GivePerson) => void; rate: number; onRate: () => void;
  /** “Hamısı” runs now (■ Dayan stops it). */ all: boolean; onAll: () => void;
  /** The lines are open (after the check, or Kömək's “Mətni göstər”). */ revealed: boolean;
  /** After a right answer, while its sound plays: the target says this in their own bubble (its “Thanks!” mouth). */ reaction?: string;
  /** Practice miss: this label is outlined as the right one. */ rightMark?: string;
  disabled: boolean;
}) {
  const art = useArtFit(); const onArt = useArtLayout(); const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [w, setW] = useState(0);
  const height = Math.max(MIN_H, Math.round(SCENE_H * Math.max(art, ART_MIN)));
  // After the check the plate row goes (mockup .lsc.res): the table comes down and the people with it.
  const done = disabled;
  const inner = Math.max(0, w - 12);
  const total = COLS.reduce((a, b) => a + b, 0);
  // Each column's place across the scene (crowd: left 6, gap 4), for the table's curve and the items on it.
  const share = (inner - 4 * (COLS.length - 1)) / total; // flex: the room the gaps leave, by COLS
  const cols = COLS.map((c, i) => {
    const left = 6 + COLS.slice(0, i).reduce((a, k) => a + k * share + 4, 0);
    return { left, width: c * share, mid: left + c * share / 2 };
  });
  const table = tableAt(w, height, done);
  // How far the table's top edge lies under its highest point at a column: measured at the column's far side, so the
  // whole waist line of the person there is behind the wood (Codex 17 Dec: no straight cut may show at the sides).
  const dip = cols.map(c => Math.max(table.dip(c.left), table.dip(c.left + c.width)));
  const maxDip = Math.max(0, ...dip);
  const crowdFor = (h: number, after: boolean) => h - 8 - (tableAt(w, h, after).top - SINK - maxDip);
  const crowdH = crowdFor(height, done);
  // One growth for everyone at the table (seen 17 Dec: an HD İlora growing alone stood bigger than the people nearer the
  // camera). Each person may grow past its art-1 size only while its picture keeps PX_TARGET; the weakest one decides.
  // The art-1 size is the one before the table moved to the front (review 17 Dec: ~420 px poses at 2.5–3 px/pt; drawing
  // them bigger behind the table cost sharpness), and the same before and after the check, so nobody jumps.
  const atOne = (i: number) => SCENE_H - 8 - DOCK - BACK[i] - BUBBLE - 10;
  const grow = Math.max(1, Math.min(...task.give.people.map((_, i) => TABLE_PX / PX_TARGET / Math.max(1, atOne(i)))));
  const ratio = 1 / TABLE_RATIO; // height ÷ width of every person's picture
  // Sizes come from the scene before the check (its table stands higher), so after it the people only move down with the
  // table — nobody grows or jumps (owner, 17 Dec 2026); the room they gain is wall above the bubbles.
  const sizeH = crowdFor(height, false);
  const figs = task.give.people.map((_, i) => {
    const colW = cols[i].width;
    // A column nearer the table's middle stands higher by what its curve lies higher there (all sink the same depth).
    const lift = maxDip - dip[i];
    const area = sizeH - BACK[i] - BUBBLE - 10 - lift;
    // Never smaller than at art 1 because of the pixel rule (Codex: good pictures are not shrunk for a number); the
    // HD poses (TABLE_PX) grow while they keep PX_TARGET.
    const full = Math.min(colW * ratio, atOne(i) * grow);
    // Room for the whole picture (or nearly: it shrinks by less than its hands) → hands on the table; else → lower,
    // hands under the edge (`under` of the picture stands below the crowd, behind the table).
    const low = full * (1 - HANDS) > area;
    const figH = Math.max(0, low ? Math.min(full, area / (1 - MAX_UNDER)) : Math.min(area, full));
    const under = low && figH > 0 ? Math.max(0, figH - area) : 0; // no room at all → nothing sinks (review 17 Dec)
    const figW = figH / ratio;
    return { figH, figW, under, lift };
  });
  const item = task.give.item;
  const i = task.give.people.findIndex(p => p.label === choice); // who has the item (-1: the plate)
  return <View onLayout={e => { onArt?.(e); setW(e.nativeEvent.layout.width); }} style={[b.scene, { height }]}>
    <Image source={TABLE_PLACE[task.give.place]} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition={{ left: '50%', top: '64%' }} />
    <View style={[b.crowd, { height: crowdH }]}>
      {task.give.people.map((p, i) => {
        const { figH, figW, under, lift } = figs[i];
        const off = !shown.includes(p.label);
        const has = choice === p.label;
        // “Thanks!”: only the mouth changes — a small layer over the same picture (tableArt.ts), so nobody jumps.
        const talk = reaction && p.label === task.answer ? TABLE_ART[p.art].talk : null;
        const on = speaking === p.label;
        const name = resolveNames(p.label);
        return <View key={p.label} style={[b.col, { flex: COLS[i], paddingTop: BACK[i], marginBottom: lift - under }]}>
          {revealed
            ? <Pressable accessibilityRole="button" accessibilityLabel={`${name}: ${p.line}. Yenidən dinlə`} disabled={off} accessibilityState={{ disabled: off }}
                onPress={() => { if (!off) onPlay(p); }} style={[b.bubble, b.bubbleText, on && b.bubbleOn, off && { opacity: 1 - scene.offOpacity }]}>
                {/* “Thanks!” stands over the line, which keeps its room (invisible): the bubble never changes size. */}
                <Text style={[b.line, on && { color: d.surface }, reaction && p.label === task.answer && { opacity: 0 }]}>{p.line}</Text>
                {reaction && p.label === task.answer ? <View pointerEvents="none" style={b.reactIn}><Text style={[b.line, on && { color: d.surface }]}>{reaction}</Text></View> : null}
                {heard.includes(p.label) ? <Tick /> : null}
                <View style={[b.tail, on && b.tailOn]} />
              </Pressable>
            // A person Kömək turned off has no sound bubble at all (owner, 17 Dec 2026); its room stays, so nothing moves.
            : off ? <View style={{ height: BUBBLE, alignSelf: 'stretch' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" />
            : <View style={[b.bubble, on && b.bubbleOn]}>
                <SoundButton size={36} label={`${name} — dinlə`} onPress={() => onPlay(p)} />
                <View style={{ flex: 1, minWidth: 0 }}><GlowLine active={on} rate={rate} height={28} /></View>
                {heard.includes(p.label) ? <Tick /> : null}
                <View style={[b.tail, on && b.tailOn]} />
              </View>}
          <Pressable accessibilityRole="button" accessibilityLabel={has ? `${name}: ${item === 'tea' ? 'çay' : 'su'} ondadır. Geri götür` : `${name}: ${item === 'tea' ? 'çayı' : 'suyu'} ver`}
            disabled={disabled || off} accessibilityState={{ disabled: disabled || off, selected: has }} onPress={() => onPick(has ? '' : p.label)}
            style={[b.person, rightMark === p.label && b.right]}>
            {/* The light behind the one who speaks (mockup .glow): the same for everyone. */}
            {on ? <View pointerEvents="none" style={b.glow}><Svg width="100%" height="100%"><Defs><RadialGradient id={`l${id}${i}`} cx="50%" cy="50%" rx="50%" ry="50%">
              <Stop offset="0" stopColor={scene.light} stopOpacity={0.95} /><Stop offset="1" stopColor={scene.light} stopOpacity={0} /></RadialGradient></Defs>
              <Ellipse cx="50%" cy="50%" rx="50%" ry="50%" fill={`url(#l${id}${i})`} /></Svg></View> : null}
            <View style={{ height: figH, width: figW }}>
              <Image source={TABLE_ART[p.art].src} style={StyleSheet.absoluteFill} contentFit="contain" />
              {talk ? <Image source={talk.src} style={[b.talk, { left: talk.x * figW, top: talk.y * figH, width: talk.w * figW, height: talk.h * figH }]} contentFit="fill" /> : null}
              {/* Turned off (owner, 17 Dec 2026): faded colours, not see-through — the same picture as a flat tint laid over it. */}
              {off ? <Image source={TABLE_ART[p.art].src} style={[StyleSheet.absoluteFill, { opacity: scene.offOpacity }]} contentFit="contain" tintColor={scene.wall} /> : null}
            </View>
          </Pressable>
        </View>;
      })}
    </View>
    {/* The round table's near half, in FRONT of the people (visual audit B, owner 17 Dec 2026): its top edge covers their
        waist line, its shade falls softly on them. Taps go through it to the people. */}
    <TableFront w={w} table={table} />
    {done ? null : <View style={b.dock}>
      {/* Both sides share the room equally, so the plate stays in the middle whatever the pills' widths. */}
      <View style={[b.side, { alignItems: 'flex-start' }]}><SpeedPill rate={rate} onRate={onRate} /></View>
      {/* The learner's plate: the item waits here; once it is given, the saucer stays, faded (owner, 17 Dec 2026). */}
      <Pressable accessibilityRole="button" accessibilityLabel={choice ? (item === 'tea' ? 'Çayı boşqaba qaytar' : 'Suyu boşqaba qaytar') : item === 'tea' ? 'Çay fincanı boşqabdadır' : 'Su stəkanı boşqabdadır'}
        accessibilityState={{ disabled: disabled || !choice }} disabled={disabled || !choice} onPress={() => onPick('')} style={b.tray}>
        <View style={[b.plate, choice ? { opacity: scene.plateGone } : null]}>
          <Svg width="100%" height="100%" viewBox="0 0 128 30" preserveAspectRatio="none"><Defs><RadialGradient id={`p${id}`} cx="50%" cy="38%" rx="50%" ry="62%">
            <Stop offset="0.52" stopColor={scene.plateLight} /><Stop offset="0.68" stopColor={scene.plateMid} /><Stop offset="1" stopColor={scene.plateDark} /></RadialGradient></Defs>
            <Ellipse cx={64} cy={15} rx={64} ry={15} fill={`url(#p${id})`} /></Svg>
        </View>
      </Pressable>
      <View style={b.side}><AllPill all={all} onAll={onAll} /></View>
    </View>}
    {/* The item: on the plate, or on the table in front of the one who has it (contact shadow, no ring, not in the air).
        One picture that moves between the places (owner, 17 Dec 2026), drawn over the plate and the table; taps go
        through it to the plate and the people. */}
    {/* Not before the scene is measured (the plate's place depends on its width), nor on a plate that has gone. */}
    {w > 0 && !(done && i < 0) ? <GiveItem src={ITEM[item]} ratio={ITEM_RATIO[item]} id={id} owner={i >= 0 ? choice : ''} rest={i >= 0
      ? { cx: cols[i].mid, bottom: table.top - table.dip(cols[i].mid) - ITEM_SINK, w: figs[i].figW * ITEM_W[item] }
      : PLATE_CUP(w)} /> : null}
  </View>;
}

/** Where the cup waits on the learner's plate: the tray is the dock's middle (dock bottom 8, cup 9 above the tray's
 *  bottom, 46 wide — the sizes the plate had). */
const PLATE_CUP = (w: number) => ({ cx: w / 2, bottom: 8 + 9, w: 46 });
/** The move (owner, 17 Dec 2026: 200–400 ms, no physics): 300 ms, eased both ends, along a low arc — it rises by
 *  ARC of its own height at the middle, as an item lifted from one place and set down at the other. Reduce motion on:
 *  it is simply there (DAN-13). Only the picture moves; the answer, the check and the score do not wait for it. */
const MOVE_MS = 300, ARC = 0.35;
type Rest = { cx: number; bottom: number; w: number };
function GiveItem({ src, ratio, id, owner, rest }: { src: number; ratio: number; id: string; owner: string; rest: Rest }) {
  const reduced = useReducedMotion();
  const onTable = owner !== '';
  const cx = useSharedValue(rest.cx), bottom = useSharedValue(rest.bottom), w = useSharedValue(rest.w);
  const arc = useSharedValue(0), shade = useSharedValue(onTable ? 1 : 0);
  const was = useRef(owner); // who had it last ('' = the plate)
  useEffect(() => {
    // Only a new owner moves it; the scene's own changes (layout, the table going down after the check) set it at once.
    const move = owner !== was.current && !reduced;
    was.current = owner;
    const t = (v: number) => withTiming(v, { duration: MOVE_MS, easing: Easing.inOut(Easing.cubic) });
    if (move) {
      cx.value = t(rest.cx); bottom.value = t(rest.bottom); w.value = t(rest.w); shade.value = t(onTable ? 1 : 0);
      // A new owner mid-flight: carry on from the same height (sin is symmetric), never drop (review 17 Dec).
      const a = arc.value;
      arc.value = a > 0 && a < 1 ? Math.min(a, 1 - a) : 0;
      arc.value = withTiming(1, { duration: MOVE_MS, easing: Easing.linear });
    } else {
      cx.value = rest.cx; bottom.value = rest.bottom; w.value = rest.w; shade.value = onTable ? 1 : 0; arc.value = 1;
    }
  }, [owner, onTable, rest.cx, rest.bottom, rest.w, reduced, cx, bottom, w, arc, shade]);
  const box = useAnimatedStyle(() => ({
    left: cx.value - w.value / 2, bottom: bottom.value, width: w.value, height: w.value * ratio,
    transform: [{ translateY: -Math.sin(Math.PI * arc.value) * ARC * w.value * ratio }],
  }));
  const contact = useAnimatedStyle(() => ({ opacity: shade.value, bottom: -w.value * 0.115, height: w.value * 0.27 }));
  return <Animated.View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[b.onTable, box]}>
    <Animated.View style={[b.contact, contact]}><Svg width="100%" height="100%"><Defs><RadialGradient id={`c${id}`} cx="50%" cy="50%" rx="50%" ry="50%">
      <Stop offset="0" stopColor={scene.contact} stopOpacity={0.45} /><Stop offset="1" stopColor={scene.contact} stopOpacity={0} /></RadialGradient></Defs>
      <Ellipse cx="50%" cy="50%" rx="50%" ry="50%" fill={`url(#c${id})`} /></Svg></Animated.View>
    <Image source={src} style={StyleSheet.absoluteFill} contentFit="contain" />
  </Animated.View>;
}

/** “▶ Hamısı” / “■ Dayan” (owner, 17 Dec 2026): the speed pill's size and colours; both labels are laid out in the
 *  same box (one invisible), so the pill never changes size when it switches. */
function AllPill({ all, onAll }: { all: boolean; onAll: () => void }) {
  const label = (stop: boolean, hidden: boolean) => <View style={[b.allRow, hidden && b.allHidden]}>
    {stop ? <Icon name="stop" size={14} color={d.surface} stroke={2.4} /> : <SoundIcon size={14} color={d.purple} />}
    <Text style={[b.allText, stop && { color: d.surface }]}>{stop ? ALL_STOP : 'Hamısı'}</Text>
  </View>;
  return <Pressable accessibilityRole="button" accessibilityLabel={all ? 'Dinləməni dayandır' : 'Hamısını dinlə'} onPress={() => { tapHaptic(); onAll(); }} hitSlop={6}
    style={({ pressed }) => [b.allPill, all && { backgroundColor: d.purple }, pressed && { opacity: .8 }]}>
    {label(all, false)}{label(!all, true)}
  </Pressable>;
}

function Tick() {
  return <View style={b.tick}><Icon name="check" size={11} color={d.purple} stroke={3} /></View>;
}

const b = StyleSheet.create({
  scene: { borderRadius: 24, overflow: 'hidden', backgroundColor: scene.wall },
  crowd: { position: 'absolute', left: 6, right: 6, top: 8, flexDirection: 'row', gap: 4 },
  table: { position: 'absolute', bottom: 0 },
  onTable: { position: 'absolute' },
  // The contact shadow keeps the proportions it had round the 52 pt cup (−8 / −8, 14 high, 6 below), now scaled with the item.
  contact: { position: 'absolute', left: '-15%', right: '-15%' },
  // Bottom-up: the bubble stands right over the head. When a grown scene is taller than the pictures can use (their
  // column is too narrow), the free room is the wall above the bubbles, never a gap between bubble and head.
  col: { alignItems: 'center', minHeight: 0, justifyContent: 'flex-end' },
  bubble: { height: BUBBLE, minWidth: 92, maxWidth: '100%', alignSelf: 'stretch', borderRadius: 24, backgroundColor: d.surface, flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingLeft: 6, paddingRight: 10, shadowColor: d.shadow, shadowOpacity: .18, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 3 },
  bubbleOn: { backgroundColor: d.purple },
  bubbleText: { height: undefined, minHeight: BUBBLE, paddingVertical: 6, paddingHorizontal: 8, justifyContent: 'center' },
  line: { color: d.ink, fontSize: 15, lineHeight: 19, ...font.extrabold, textAlign: 'center', flexShrink: 1 },
  tail: { position: 'absolute', left: '50%', bottom: -7, marginLeft: -7, width: 0, height: 0, borderLeftWidth: 7, borderRightWidth: 7, borderTopWidth: 7,
    borderLeftColor: 'transparent', borderRightColor: 'transparent', borderTopColor: d.surface },
  tailOn: { borderTopColor: d.purple },
  tick: { position: 'absolute', top: -5, right: -5, width: 20, height: 20, borderRadius: 10, backgroundColor: d.purpleSoft, borderWidth: 2, borderColor: d.surface, alignItems: 'center', justifyContent: 'center' },
  person: { alignSelf: 'stretch', marginTop: 10, borderRadius: 18, alignItems: 'center', justifyContent: 'flex-end' },
  right: { borderWidth: 3, borderStyle: 'dashed', borderColor: d.actionLight, backgroundColor: scene.rightFill },
  glow: { position: 'absolute', left: 0, right: 0, top: 0, height: '72%' },
  reactIn: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  talk: { position: 'absolute' },
  side: { flex: 1, alignItems: 'flex-end' },
  allPill: { minHeight: 40, paddingHorizontal: 8, borderRadius: 999, backgroundColor: d.purpleSoft, alignItems: 'center', justifyContent: 'center' },
  allRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  allHidden: { height: 0, opacity: 0, overflow: 'hidden' },
  allText: { color: d.purple, fontSize: 15, ...font.extrabold },
  dock: { position: 'absolute', left: 10, right: 10, bottom: 8, height: 62, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tray: { width: 128, height: 62 },
  plate: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 30, borderRadius: 999, overflow: 'hidden' },
});
