// V2 L1 “Dinlə və et” — “Kimə?” board (pilot d4_c05, 16 Dec 2026). Mockup: docs/ekran-v2/vizual/v3/L1.html (frames
// L1_01–L1_15, CSS .lsc / .crowd / .bb / .per / .held / .dock), plan v3/L1_plan.md. Sizes and colours are the mockup's
// (theme.ts `scene` tokens); the sound button is the app's SoundButton, the sound line its GlowLine, the speed pill its
// SpeedPill. Three people sit round a table at three depths, each with a sound bubble over the head; the learner hears
// them and gives the item (tea / water) to the one the task asks for.
//  • Nothing in English before the answer: a bubble shows only ▶ and the sound line; the lines open after the check (or
//    with Kömək's “Mətni göstər”).
//  • The same sign for everyone: the speaker's bubble turns purple and the light behind them comes on; ✓ = heard. The
//    poses are all neutral before the answer (the target's “talk” pose only for the reaction after a right answer).
//  • Giving: tap a person (the item goes to them); tap the given item to put it back on the plate (Codex R1 Q9: tap is the
//    pilot's way; dragging is not built yet). One item only, so a second person simply takes it.
import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../../AppText'; // system font size capped (MAX_FONT_SCALE): the lines must fit their columns
import Svg, { Defs, Ellipse, RadialGradient, Stop } from 'react-native-svg';
import type { ChoiceTask, GivePerson } from '../../../data/designLessonTypes';
import { GIVE_TALK_SHIFT, type GiveArt, type GIVE_TALK_ART } from '../../../data/screens/giveArt';
import { resolveNames } from '../../../config/characters';
import { ART_MIN, useArtFit, useArtLayout } from '../fit';
import GlowLine from '../GlowLine';
import Icon from '../Icons';
import { SpeedPill, tapHaptic } from '../parts';
import { SoundButton, SoundIcon } from '../TaskScreens';
import { d, font, scene } from '../theme';

const ART = {
  course: require('../../../../assets/screens/l1/bg_course_morning.webp'),
  cafe: require('../../../../assets/screens/l1/bg_cafe_table.webp'),
  cafeman: require('../../../../assets/screens/l1/cafeman_neutral.webp'),
  bun: require('../../../../assets/screens/r1/bun_neutral.webp'),
  ilora: require('../../../../assets/screens/l1/ilora_neutral.webp'),
  lamir: require('../../../../assets/screens/l1/lamir_neutral.webp'),
  tea: require('../../../../assets/screens/l1/tea_cup.webp'),
  water: require('../../../../assets/screens/l1/water_glass.webp'),
};
/** The reaction pose after a right answer (mockup L1_07: bun_talk “Thanks!”). Only targets need one: the list of
 *  arts with a talk pose is GIVE_TALK_ART (check-screens checks every target against it); the type demands an image for each. */
const TALK_POSE: Record<(typeof GIVE_TALK_ART)[number], number> = {
  bun: require('../../../../assets/screens/r1/bun_talk.webp'),
  lamir: require('../../../../assets/screens/l1/lamir_talk.webp'),
};
const TALK: Partial<Record<GiveArt, number>> = TALK_POSE;
/** Width × height of each picture in pixels (from the files). */
const SIZE: Record<string, [number, number]> = { cafeman: [243, 423], bun: [232, 416], bunTalk: [256, 413], ilora: [241, 419], lamir: [327, 398], lamirTalk: [368, 398] };
const RATIO = (k: string) => SIZE[k][1] / SIZE[k][0];
const SHIFT: Partial<Record<GiveArt, number>> = GIVE_TALK_SHIFT;
const ITEM_RATIO = { tea: 320 / 276, water: 298 / 320 };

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
  /** After a right answer, while its sound plays: the target says this in their own bubble (talk pose). */ reaction?: string;
  /** Practice miss: this label is outlined as the right one. */ rightMark?: string;
  disabled: boolean;
}) {
  const art = useArtFit(); const onArt = useArtLayout();
  const [w, setW] = useState(0);
  const height = Math.max(MIN_H, Math.round(SCENE_H * Math.max(art, ART_MIN)));
  // After the check the plate row goes (mockup .lsc.res): the people come down to the table edge.
  const done = disabled;
  const crowdH = height - 8 - (done ? 6 : DOCK);
  const inner = Math.max(0, w - 12);
  const total = COLS.reduce((a, b) => a + b, 0);
  const item = task.give.item;
  const itemW = 52, itemH = Math.round(52 * ITEM_RATIO[item]);
  return <View onLayout={e => { onArt?.(e); setW(e.nativeEvent.layout.width); }} style={[b.scene, { height }]}>
    <Image source={ART[task.give.place]} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition={{ left: '50%', top: '64%' }} />
    {/* The round table (mockup .rtable): a wide ellipse whose top shows under the people. */}
    <View pointerEvents="none" style={[b.table, { bottom: (done ? 6 : DOCK) - 4 }]}>
      <Svg width="100%" height={100} viewBox={`0 0 ${Math.max(1, inner + 28)} 100`} preserveAspectRatio="none">
        <Defs>
          <RadialGradient id="wood" cx="50%" cy="0%" rx="60%" ry="90%" fx="50%" fy="0%">
            <Stop offset="0" stopColor={scene.tableLight} /><Stop offset="0.55" stopColor={scene.tableMid} /><Stop offset="1" stopColor={scene.tableDark} />
          </RadialGradient>
        </Defs>
        <Ellipse cx={(inner + 28) / 2} cy={50} rx={(inner + 28) / 2} ry={50} fill="url(#wood)" stroke={scene.tableRim} strokeWidth={3} />
      </Svg>
    </View>
    <View style={[b.crowd, { height: crowdH }]}>
      {task.give.people.map((p, i) => {
        const colW = inner * COLS[i] / total - 4;
        const off = !shown.includes(p.label);
        const has = choice === p.label;
        const talk = Boolean(reaction && p.label === task.answer && TALK[p.art]);
        // The person's box is always the neutral pose's: the talk pose is drawn at the same pixel scale, bottoms together,
        // its head moved back onto the neutral head (measured GIVE_TALK_SHIFT) — no jump, no resize (owner, 17 Dec 2026).
        const ratio = RATIO(p.art);
        const area = crowdH - BACK[i] - BUBBLE - 10;
        // Never larger than at art 1 (owner, 17 Dec 2026: no stretching, no loss of quality): the poses are ~420 px tall
        // and at art 1 already near the phone's own pixels (2.5–3 px/pt). A grown scene gives the room to the wall above;
        // the people grow once HD poses come (docs/YOXLAMA_VE_ISLER.md “Müvəqqəti həllər”).
        const atOne = SCENE_H - 8 - (done ? 6 : DOCK) - BACK[i] - BUBBLE - 10;
        const figH = Math.max(0, Math.min(area, colW * ratio, atOne));
        const px = figH / SIZE[p.art][1];
        const talkSize = SIZE[`${p.art}Talk`];
        const talkBox = talk && talkSize ? { width: talkSize[0] * px, height: talkSize[1] * px, left: (figH / ratio - talkSize[0] * px) / 2 - (SHIFT[p.art] ?? 0) * px } : null;
        const on = speaking === p.label;
        const name = resolveNames(p.label);
        return <View key={p.label} style={[b.col, { flex: COLS[i], paddingTop: BACK[i] }]}>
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
            {on ? <View pointerEvents="none" style={b.glow}><Svg width="100%" height="100%"><Defs><RadialGradient id={`l${i}`} cx="50%" cy="50%" rx="50%" ry="50%">
              <Stop offset="0" stopColor={scene.light} stopOpacity={0.95} /><Stop offset="1" stopColor={scene.light} stopOpacity={0} /></RadialGradient></Defs>
              <Ellipse cx="50%" cy="50%" rx="50%" ry="50%" fill={`url(#l${i})`} /></Svg></View> : null}
            <View style={{ height: figH, width: figH / ratio }}>
              {talkBox ? <Image source={TALK[p.art]} style={[b.talk, talkBox]} contentFit="contain" />
                : <Image source={ART[p.art]} style={StyleSheet.absoluteFill} contentFit="contain" />}
              {/* Turned off (owner, 17 Dec 2026): faded colours, not see-through — the same picture as a flat tint laid over it. */}
              {off ? <Image source={ART[p.art]} style={[StyleSheet.absoluteFill, { opacity: scene.offOpacity }]} contentFit="contain" tintColor={scene.wall} /> : null}
            </View>
            {has ? <View pointerEvents="none" style={[b.held, { width: itemW, height: itemH }]}>
              <View style={b.ring} />
              <Image source={ART[item]} style={StyleSheet.absoluteFill} contentFit="contain" accessibilityLabel={item === 'tea' ? 'Çay fincanı' : 'Su stəkanı'} />
            </View> : null}
          </Pressable>
        </View>;
      })}
    </View>
    {done ? null : <View style={b.dock}>
      {/* Both sides share the room equally, so the plate stays in the middle whatever the pills' widths. */}
      <View style={[b.side, { alignItems: 'flex-start' }]}><SpeedPill rate={rate} onRate={onRate} /></View>
      {/* The learner's plate: the item waits here; empty (dashed) once it is given. */}
      <Pressable accessibilityRole="button" accessibilityLabel={choice ? (item === 'tea' ? 'Çayı boşqaba qaytar' : 'Suyu boşqaba qaytar') : item === 'tea' ? 'Çay fincanı boşqabdadır' : 'Su stəkanı boşqabdadır'}
        accessibilityState={{ disabled: disabled || !choice }} disabled={disabled || !choice} onPress={() => onPick('')} style={b.tray}>
        <View style={[b.plate, choice ? b.plateEmpty : null]}>
          {choice ? null : <Svg width="100%" height="100%" viewBox="0 0 128 30" preserveAspectRatio="none"><Defs><RadialGradient id="plate" cx="50%" cy="38%" rx="50%" ry="62%">
            <Stop offset="0.52" stopColor={scene.plateLight} /><Stop offset="0.68" stopColor={scene.plateMid} /><Stop offset="1" stopColor={scene.plateDark} /></RadialGradient></Defs>
            <Ellipse cx={64} cy={15} rx={64} ry={15} fill="url(#plate)" /></Svg>}
        </View>
        {choice ? null : <View style={[b.cup, { width: 46, height: Math.round(46 * ITEM_RATIO[item]) }]}>
          <Image source={ART[item]} style={StyleSheet.absoluteFill} contentFit="contain" /></View>}
      </Pressable>
      <View style={b.side}><AllPill all={all} onAll={onAll} /></View>
    </View>}
  </View>;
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
  table: { position: 'absolute', left: -8, right: -8, height: 100, transform: [{ translateY: 50 }] },
  crowd: { position: 'absolute', left: 6, right: 6, top: 8, flexDirection: 'row', gap: 4 },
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
  held: { position: 'absolute', bottom: 8, alignSelf: 'center' },
  ring: { position: 'absolute', left: -8, right: -8, bottom: -5, height: 16, borderRadius: 999, borderWidth: 2, borderColor: scene.ring },
  reactIn: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  talk: { position: 'absolute', bottom: 0 },
  side: { flex: 1, alignItems: 'flex-end' },
  allPill: { minHeight: 40, paddingHorizontal: 8, borderRadius: 999, backgroundColor: d.purpleSoft, alignItems: 'center', justifyContent: 'center' },
  allRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  allHidden: { height: 0, opacity: 0, overflow: 'hidden' },
  allText: { color: d.purple, fontSize: 15, ...font.extrabold },
  dock: { position: 'absolute', left: 10, right: 10, bottom: 8, height: 62, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tray: { width: 128, height: 62 },
  plate: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 30, borderRadius: 999, overflow: 'hidden' },
  plateEmpty: { backgroundColor: scene.plateEmpty, borderWidth: 2, borderStyle: 'dashed', borderColor: scene.plateEmptyLine },
  cup: { position: 'absolute', bottom: 9, alignSelf: 'center' },
});
