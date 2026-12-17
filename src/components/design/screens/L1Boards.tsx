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
import type { GiveArt, GIVE_TALK_ART } from '../../../data/screens/giveArt';
import { resolveNames } from '../../../config/characters';
import { ART_MIN, useArtFit, useArtLayout } from '../fit';
import GlowLine from '../GlowLine';
import Icon from '../Icons';
import { SpeedPill } from '../parts';
import { SoundButton } from '../TaskScreens';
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
/** Height / width of each picture (measured from the files). */
const RATIO: Record<string, number> = { cafeman: 423 / 243, bun: 416 / 232, bunTalk: 413 / 256, ilora: 419 / 241, lamir: 398 / 327, lamirTalk: 398 / 368 };
const ITEM_RATIO = { tea: 320 / 276, water: 298 / 320 };

/** Mockup: the columns' widths (1.08 / .92 / 1) and how far each sits back (0 / 30 / 14 px: near-left, far-middle, mid-right). */
const COLS = [1.08, 0.92, 1];
const BACK = [0, 30, 14];
/** Scene height at art 1 (mockup: about half the 360×640 screen), and the smallest that still shows faces and bubbles. */
const SCENE_H = 314;
const MIN_H = 236;
const BUBBLE = 48;
const DOCK = 80; // the plate row under the table (mockup .crowd bottom 80, .dock 62 + 8 + gap)

export type GiveMark = 'right'; // practice miss (L1_10): the right person outlined, the item flies to them

export function GiveBoard({ task, choice, onPick, shown, heard, speaking, onPlay, rate, onRate, revealed, reaction, rightMark, disabled }: {
  task: ChoiceTask & { give: NonNullable<ChoiceTask['give']> };
  /** The label of the person who has the item ('' = it is on the plate). */ choice: string;
  onPick: (label: string) => void;
  /** Kömək step 2: only these labels stay (the others go dark). */ shown: string[];
  /** Labels whose line was heard to the end (✓ on the bubble). */ heard: string[];
  /** The label whose line is playing now. */ speaking: string;
  onPlay: (p: GivePerson) => void; rate: number; onRate: () => void;
  /** The lines are open (after the check, or Kömək's “Mətni göstər”). */ revealed: boolean;
  /** After a right answer: the target's reaction bubble (“Thanks!”) and talk pose. */ reaction?: string;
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
        const ratio = talk ? RATIO[`${p.art}Talk`] : RATIO[p.art];
        const area = crowdH - BACK[i] - BUBBLE - 10;
        const figH = Math.max(0, Math.min(area, colW * ratio));
        const on = speaking === p.label;
        const name = resolveNames(p.label);
        return <View key={p.label} style={[b.col, { flex: COLS[i], paddingTop: BACK[i] }, off && { opacity: .38 }]}>
          {revealed
            ? <Pressable accessibilityRole="button" accessibilityLabel={`${name}: ${p.line}. Yenidən dinlə`} disabled={off} accessibilityState={{ disabled: off }}
                onPress={() => { if (!off) onPlay(p); }} style={[b.bubble, b.bubbleText, on && b.bubbleOn]}>
                <Text style={[b.line, on && { color: d.surface }]}>{p.line}</Text>
                {heard.includes(p.label) ? <Tick /> : null}
                <View style={[b.tail, on && b.tailOn]} />
              </Pressable>
            : <View style={[b.bubble, on && b.bubbleOn]}>
                {/* A person Kömək turned off is not heard (no button, so a screen reader offers nothing dead). */}
                {off ? <View style={{ width: 36, height: 36 }} /> : <SoundButton size={36} label={`${name} — dinlə`} onPress={() => onPlay(p)} />}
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
              <Image source={talk ? TALK[p.art] : ART[p.art]} style={StyleSheet.absoluteFill} contentFit="contain" />
            </View>
            {has ? <View pointerEvents="none" style={[b.held, { width: itemW, height: itemH }]}>
              <View style={b.ring} />
              <Image source={ART[item]} style={StyleSheet.absoluteFill} contentFit="contain" accessibilityLabel={item === 'tea' ? 'Çay fincanı' : 'Su stəkanı'} />
            </View> : null}
            {reaction && p.label === task.answer ? <View style={b.react}><Text style={b.reactText}>{reaction}</Text></View> : null}
          </Pressable>
        </View>;
      })}
    </View>
    {done ? null : <View style={b.dock}>
      <SpeedPill rate={rate} onRate={onRate} />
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
      {/* Same width as the speed pill on the other side, so the plate stays in the middle (no “Hamısı” button yet:
          a new element waiting for the owner, L1_plan audit 84). */}
      <View style={{ width: 58 }} />
    </View>}
  </View>;
}

function Tick() {
  return <View style={b.tick}><Icon name="check" size={11} color={d.purple} stroke={3} /></View>;
}

const b = StyleSheet.create({
  scene: { borderRadius: 24, overflow: 'hidden', backgroundColor: scene.wall },
  table: { position: 'absolute', left: -8, right: -8, height: 100, transform: [{ translateY: 50 }] },
  crowd: { position: 'absolute', left: 6, right: 6, top: 8, flexDirection: 'row', gap: 4 },
  col: { alignItems: 'center', minHeight: 0 },
  bubble: { height: BUBBLE, minWidth: 92, maxWidth: '100%', alignSelf: 'stretch', borderRadius: 24, backgroundColor: d.surface, flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingLeft: 6, paddingRight: 10, shadowColor: d.shadow, shadowOpacity: .18, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 3 },
  bubbleOn: { backgroundColor: d.purple },
  bubbleText: { height: undefined, minHeight: BUBBLE, paddingVertical: 6, paddingHorizontal: 8, justifyContent: 'center' },
  line: { color: d.ink, fontSize: 15, lineHeight: 19, ...font.extrabold, textAlign: 'center', flexShrink: 1 },
  tail: { position: 'absolute', left: '50%', bottom: -7, marginLeft: -7, width: 0, height: 0, borderLeftWidth: 7, borderRightWidth: 7, borderTopWidth: 7,
    borderLeftColor: 'transparent', borderRightColor: 'transparent', borderTopColor: d.surface },
  tailOn: { borderTopColor: d.purple },
  tick: { position: 'absolute', top: -5, right: -5, width: 20, height: 20, borderRadius: 10, backgroundColor: d.purpleSoft, borderWidth: 2, borderColor: d.surface, alignItems: 'center', justifyContent: 'center' },
  person: { flex: 1, alignSelf: 'stretch', marginTop: 10, borderRadius: 18, alignItems: 'center', justifyContent: 'flex-end' },
  right: { borderWidth: 3, borderStyle: 'dashed', borderColor: d.actionLight, backgroundColor: scene.rightFill },
  glow: { position: 'absolute', left: 0, right: 0, top: 0, height: '72%' },
  held: { position: 'absolute', bottom: 8, alignSelf: 'center' },
  ring: { position: 'absolute', left: -8, right: -8, bottom: -5, height: 16, borderRadius: 999, borderWidth: 2, borderColor: scene.ring },
  react: { position: 'absolute', top: 4, right: 0, backgroundColor: d.surface, borderRadius: 14, borderBottomRightRadius: 4, paddingVertical: 3, paddingHorizontal: 8,
    shadowColor: d.ink, shadowOpacity: .18, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 3 },
  reactText: { color: d.ink, fontSize: 15, lineHeight: 20, ...font.extrabold },
  dock: { position: 'absolute', left: 10, right: 10, bottom: 8, height: 62, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tray: { width: 128, height: 62 },
  plate: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 30, borderRadius: 999, overflow: 'hidden' },
  plateEmpty: { backgroundColor: scene.plateEmpty, borderWidth: 2, borderStyle: 'dashed', borderColor: scene.plateEmptyLine },
  cup: { position: 'absolute', bottom: 9, alignSelf: 'center' },
});
