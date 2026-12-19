// V2 L1 “Dinlə və et” — “Hazırla” board (Faza 1 pilot u6d5_c08, 18 Dec 2026; CODEX_MUZAKIRE_L1_hazirla.md). Built from
// the L1 “Kimə?” board's parts (L1Boards.tsx: the person with its life, the moving item with its contact shadow, ▶
// Hamısı / ■ Dayan, ✓) and the shared table (TableScene): no new art, no code-drawn things (AGENTS 24).
//  • The café counter (bg_cafe_counter): the Kafe işçisi (the apron man, his table pose) behind its wooden top, the
//    things on it in front of him, each with its English name on a tag (the menu: `salad` is the lesson's new word, so
//    its tag carries the fresh-word mark). The customer (Lamir / Tessa) stands beside the learner, out of the picture:
//    their bubble with their face is at the top left of his head, his own bubble at its right (19 Dec 2026, H-3).
//  • The order is ONE conversation: ▶ Hamısı plays the lines in order, each in its speaker's voice (dialog); the
//    speaker's bubble turns purple, the Kafe işçisi's mouth moves only with his own recording. Nothing in English is
//    heard or read of the dialog before the answer: the bubbles show only the sound line; the text opens after the check
//    (or with Kömək's “Mətni göstər”).
//  • Preparing: tap a thing (its picture moves to the learner's tray), tap it again to put it back; several may go.
//  • A picture not on the phone (Bölmə 6 downloads the salad and the sandwich; offline, or not arrived yet): the tag alone
//    stays, it works the same, and one line says “Yüklənir…”, then “Şəkil yüklənmədi.” once the download really failed — nothing blocks the task, nothing is graded by a
//    picture (remoteImages.ts OFFLINE rule).
import { Image } from 'expo-image';
import { useId, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../../AppText';
import type { ChoiceTask, GivePerson } from '../../../data/designLessonTypes';
import { GIVE_ART_VOICE } from '../../../data/screens/giveArt';
import { PREP_ART, PREP_SERVER, type PrepItem } from '../../../data/screens/prepArt';
import { TABLE_PLACE, TABLE_PX, TABLE_RATIO, TRAY_PLATE } from '../../../data/screens/tableArt';
import { resolveNames } from '../../../config/characters';
import { PICTURE_FAILED, PICTURE_LOADING, useRemoteImage, useRemoteImagesFailed } from '../../../utils/remoteImages';
import { ART_MIN, PX_TARGET, useArtFit, useArtLayout } from '../fit';
import GlowLine from '../GlowLine';
import { SpeedPill } from '../parts';
import { RemoteImage } from '../RemoteImage';
import { Avatar, TapText } from '../TaskScreens';
import { d, font, scene } from '../theme';
import { AllPill, GiveItem, Person, Tick } from './L1Boards';
import { HANDS_X, TableFront, tableUnder } from './TableScene';

/** Scene height at art 1 (as L1 “Kimə?”) and the smallest that still shows the face, the bubbles and the tags. */
const SCENE_H = 314, MIN_H = 236;
const BUBBLE = 48, TAG_H = 26, DOCK = 80;
/** The counter's top edge (the Kafe işçisi's fingertips) stands over the dock and the tag row; a grown scene gives it
 *  TABLE_SHARE of the extra height, at most TABLE_GROW (as L1: the rest goes to the person and the wall). */
const TABLE_TOP = DOCK + TAG_H + 14, TABLE_SHARE = 0.15, TABLE_GROW = 30;
/** The Kafe işçisi's head across his picture (table_cafeman.webp, measured 19 Dec 2026: the hair's widest row 0.254–0.744
 *  of the width; the head ends at 0.42 of the height, the shoulders start under it). The two bubbles stand beside his head,
 *  not over it (owner, 19 Dec 2026, H-3: after the check he had shrunk to ~50 pt under the bubble row): the customer's on
 *  his left, his own on his right, each pointing at its speaker; so he stands up to the scene's top margin. */
const HEAD = 0.25, HEAD_GAP = 8;
/** The customer's face (Avatar 34 + its 6 pt gap) left of their bubble, and the bubble's narrowest (p.bubble minWidth). */
const FACE = 40, BUBBLE_MIN = 92;
/** How far a thing's foot stands in from the counter's edge (L1 ITEM_SINK) and the tag's gap under it. */
const ITEM_SINK = 16, TAG_GAP = 2;
/** On the tray (tray_plate, 128 pt; owner 19 Dec 2026: natural size, no small icons, a contact shadow on the tray): the
 *  things keep their counter sizes to each other (PREP_ART.w), the tallest (the tea cup with its steam) TRAY_ITEM_H high
 *  — the room between the tray's foot and the tag row (measured: the tags end ≥ 76 pt over the scene's bottom; a foot at
 *  TRAY_FOOT + 55 = 72). Those on it stand side by side in counter order, TRAY_GAP apart, centred on the plate; only when
 *  they would be wider than TRAY_FIT (the plate's flat part) are they scaled down together (two never are: the widest
 *  pair, sandwich + salad, is 117 pt). */
const TRAY_W = 128, TRAY_ITEM_H = 55, TRAY_FOOT = 8 + 9, TRAY_GAP = 2, TRAY_FIT = 120;
const TRAY_K = TRAY_ITEM_H / Math.max(...Object.values(PREP_ART).map(a => a.w * a.ratio));

export type PrepMarks = Record<string, 'correct' | 'wrong'>;

export function PrepareBoard({ task, picks, onToggle, shown, heard, speakingLine, all, onAll, rate, onRate, revealed, reaction, marks, rightMark, disabled }: {
  task: ChoiceTask & { prepare: NonNullable<ChoiceTask['prepare']> };
  /** The things on the tray. */ picks: string[];
  onToggle: (item: string) => void;
  /** Kömək step 2: only these things stay (the others go dark). */ shown: string[];
  /** Line indexes heard to the end. */ heard: number[];
  /** The dialog line playing now (-1: none). */ speakingLine: number;
  all: boolean; onAll: () => void; rate: number; onRate: () => void;
  /** The dialog's text is open (after the check, or Kömək's “Mətni göstər”). */ revealed: boolean;
  /** After a right answer, while its sound plays: the customer's thanks in their bubble. */ reaction?: string;
  /** After the check: each thing right or wrong (gradeSheet rows). */ marks?: PrepMarks;
  /** Practice miss: the things that should be on the tray are outlined. */ rightMark?: string[];
  disabled: boolean;
}) {
  const art = useArtFit(); const onArt = useArtLayout(); const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [w, setW] = useState(0);
  const height = Math.max(MIN_H, Math.round(SCENE_H * Math.max(art, ART_MIN)));
  const lines = task.dialog ?? [];
  const customer = lines.find(l => l.from !== 'other')?.from ?? 'B';
  const workerAt = lines.findIndex(l => l.from === 'other');
  const worker: GivePerson = { label: 'Kafe işçisi', art: PREP_SERVER, voice: GIVE_ART_VOICE[PREP_SERVER], line: lines[workerAt]?.text ?? '' };
  const playingFrom = speakingLine >= 0 ? lines[speakingLine]?.from : undefined;
  const custOn = playingFrom !== undefined && playingFrom !== 'other' || Boolean(reaction);
  const workerOn = playingFrom === 'other';
  const custHeard = lines.every((l, i) => l.from === 'other' || heard.includes(i));
  const workerHeard = lines.every((l, i) => l.from !== 'other' || heard.includes(i));

  // The counter: its top edge passes through the Kafe işçisi's fingertips where it lies lowest (TableScene tableUnder).
  const top = TABLE_TOP + Math.min(TABLE_GROW, Math.max(0, height - SCENE_H) * TABLE_SHARE);
  // The Kafe işçisi: from the scene's top margin to the counter, growing past art 1 only while he stays sharp, and never so
  // wide that a bubble beside his head gets narrower than BUBBLE_MIN.
  const atOne = SCENE_H - 8 - TABLE_TOP;
  const roomW = Math.max(0, (w - 16 - FACE - 2 * HEAD_GAP - 2 * BUBBLE_MIN) / (2 * HEAD * TABLE_RATIO));
  const figH = Math.max(0, Math.min(height - 8 - top, Math.max(atOne, TABLE_PX / PX_TARGET), roomW));
  const figW = figH * TABLE_RATIO;
  // Standing where the two bubbles beside his head get the same width (the customer's also holds their face).
  const cx = w / 2 + FACE / 2;
  const headL = cx - HEAD * figW - HEAD_GAP, headR = cx + HEAD * figW + HEAD_GAP;
  const table = tableUnder(w, top, cx - figW / 2 + HANDS_X[0] * figW, cx - figW / 2 + HANDS_X[1] * figW);
  const opts = task.options as PrepItem[];
  const slot = (k: number) => (w * (k + 0.5)) / opts.length;
  const counterAt = (k: number, item: PrepItem) => ({ cx: slot(k), bottom: table.top - table.dip(slot(k)) - ITEM_SINK, w: figW * PREP_ART[item].w });
  const onTray = opts.filter(i => picks.includes(i));
  const trayW = onTray.map(i => PREP_ART[i].w * TRAY_K);
  const trayTotal = trayW.reduce((a, b) => a + b, 0) + TRAY_GAP * Math.max(0, onTray.length - 1);
  const trayS = Math.min(1, TRAY_FIT / Math.max(1, trayTotal));
  const trayAt = (item: PrepItem) => {
    const j = onTray.indexOf(item);
    const left = w / 2 - (trayTotal * trayS) / 2 + trayW.slice(0, j).reduce((a, b) => a + (b + TRAY_GAP) * trayS, 0);
    return { cx: left + (trayW[j] * trayS) / 2, bottom: TRAY_FOOT, w: trayW[j] * trayS };
  };
  const name = resolveNames(`{${customer}}`);
  const custLines = lines.filter(l => l.from !== 'other').map(l => l.text);

  return <View onLayout={e => { onArt?.(e); setW(e.nativeEvent.layout.width); }} style={[p.scene, { height }]}>
    <Image source={TABLE_PLACE[task.prepare.place]} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition={{ left: '50%', top: '58%' }} />
    {/* The Kafe işçisi behind the counter, his bubble over his head. */}
    {w > 0 ? <View pointerEvents="none" style={[p.server, { left: cx - figW / 2, width: figW, bottom: table.top - 1 }]}>
      <Person p={worker} text={worker.line} playing={workerOn} listening={speakingLine >= 0 && !workerOn} off={false} w={figW} h={figH} breathDelay={0} />
    </View> : null}
    {/* His bubble: right of his head, its tail pointing at it (the customer's is left of it, so the two never meet). */}
    {w > 0 ? <View style={[p.serverBubble, { left: headR }]}>
      <Bubble on={workerOn} heard={workerHeard} rate={rate} revealed={revealed} texts={[worker.line]} label={`${worker.label} — danışır`} left />
    </View> : null}
    <TableFront w={w} table={table} />
    {/* The customer, beside the learner (out of the picture): their face and their bubble. */}
    <View style={[p.customer, { width: Math.max(0, headL - 8) }]}>
      <Avatar who={customer} size={34} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Bubble on={custOn} heard={custHeard} rate={rate} revealed={revealed} texts={reaction ? [reaction] : custLines} label={`${name} — danışır`} left />
      </View>
    </View>
    {revealed ? null : <NoPicture items={opts} top={8 + BUBBLE + 8} />}
    {/* The tags: the menu's names on the counter, under each thing. */}
    {w > 0 ? opts.map((item, k) => {
      const on = picks.includes(item), off = !shown.includes(item), m = marks?.[item];
      const state = m === 'wrong' ? (on ? 'bad' : 'miss') : m === 'correct' && on ? 'ok' : on ? 'on' : rightMark?.includes(item) ? 'miss' : '';
      const at = counterAt(k, item);
      const tw = Math.min(w / opts.length - 6, 96);
      return <Pressable key={item} accessibilityRole="checkbox" accessibilityState={{ checked: on, disabled: disabled || off }}
        accessibilityLabel={`${item} — ${PREP_ART[item].az}. ${on ? 'Sinidədir. Geri qoy' : 'Siniyə qoy'}${state === 'miss' ? ', buraxılıb' : state === 'bad' ? ', səhv' : state === 'ok' ? ', düzdür' : ''}`}
        disabled={disabled || off} onPress={() => onToggle(item)} hitSlop={{ top: 40, bottom: 6 }}
        style={[p.tag, { left: at.cx - tw / 2, width: tw, bottom: at.bottom - TAG_H - TAG_GAP }, off && { opacity: 1 - scene.offOpacity },
          state === 'on' && p.tagOn, state === 'ok' && { borderColor: d.green, backgroundColor: d.greenSoft }, state === 'bad' && { borderColor: d.red, backgroundColor: d.redSoft },
          state === 'miss' && { borderStyle: 'dashed', borderColor: d.green }]}>
        <TapText text={item} style={[p.tagText, state === 'on' && { color: d.surface }, state === 'ok' && { color: d.greenText }, state === 'bad' && { color: d.redText }]} freshOnly />
      </Pressable>;
    }) : null}
    {/* After the check the tray stays (what was put on it is the answer); only the pills go. Drawn BEFORE the things, so a
        thing put on the tray stands on the plate (19 Dec 2026: drawn after them, the plate hid all but their tops). */}
    <View style={p.dock} pointerEvents="box-none">
      <View style={[p.side, { alignItems: 'flex-start' }]}>{disabled ? null : <SpeedPill rate={rate} onRate={onRate} />}</View>
      {/* The learner's tray (the owner's plate drawing, N3): the things put on it stand here. */}
      <View accessible accessibilityLabel={picks.length ? `Sinidə: ${picks.map(x => PREP_ART[x as PrepItem]?.az ?? x).join(', ')}` : 'Sini boşdur'} style={p.tray}>
        <Image source={TRAY_PLATE.src} style={[p.plate, { height: TRAY_W * TRAY_PLATE.ratio }]} contentFit="contain" accessible={false} />
      </View>
      <View style={p.side}>{disabled ? null : <AllPill all={all} onAll={onAll} />}</View>
    </View>
    {/* The things: on the counter, or on the tray. One picture each that moves between the two (L1 GiveItem: 300 ms arc);
        the contact shadow on both, so `owner` is never '' (GiveItem's “on the plate, no shadow” is L1 “Kimə?”'s). When a
        thing is put on or taken off the tray, the others there move over in the same arc (the owner names how many stand
        on it), never jump. A thing Kömək turned off fades. */}
    {w > 0 ? opts.map((item, k) => {
      const off = !shown.includes(item), on = picks.includes(item);
      const a = PREP_ART[item];
      return <View key={item} pointerEvents="none" style={[StyleSheet.absoluteFill, off && { opacity: 1 - scene.offOpacity }]}>
        <GiveItem src={'src' in a ? a.src : 0} ratio={a.ratio} id={`${id}${k}`} owner={on ? `tray${onTray.length}` : 'counter'} rest={on ? trayAt(item) : counterAt(k, item)}>
          {'remote' in a ? <RemoteImage id={a.remote} style={StyleSheet.absoluteFill} /> : undefined}
        </GiveItem>
      </View>;
    }) : null}
  </View>;
}

/** A speaker's bubble: before the answer only the sound line (lit while they speak) and ✓ once all their lines were heard;
 *  after it, their lines. */
function Bubble({ on, heard, rate, revealed, texts, label, left }: { on: boolean; heard: boolean; rate: number; revealed: boolean; texts: string[]; label: string; left?: boolean }) {
  return <View accessible accessibilityLabel={revealed ? `${label}: ${texts.join(' ')}` : label} style={[p.bubble, revealed ? p.bubbleText : p.bubbleLine, on && p.bubbleOn]}>
    {revealed
      ? <View style={{ gap: 2, flex: 1, minWidth: 0 }}>{texts.map((t, i) => <Text key={i} style={[p.line, on && { color: d.surface }]}>{t}</Text>)}</View>
      : <View style={{ flex: 1, minWidth: 0 }}><GlowLine active={on} rate={rate} height={26} /></View>}
    {heard ? <Tick /> : null}
    <View style={[p.tail, left ? p.tailLeft : null, on && (left ? p.tailLeftOn : p.tailOn)]} />
  </View>;
}

/** One line when a thing's picture is not on the phone (offline, or not drawn yet): the task goes on with the tags. */
function NoPicture({ items, top }: { items: PrepItem[]; top: number }) {
  // One hook per downloaded thing of PREP_ART (a fixed list), whatever this counter holds.
  const salad = useRemoteImage(PREP_ART.salad.remote), sandwich = useRemoteImage(PREP_ART.sandwich.remote);
  const have: Partial<Record<PrepItem, string | undefined>> = { salad, sandwich };
  const missing = items.flatMap(i => { const art = PREP_ART[i]; return 'remote' in art && !have[i] ? [art.remote] : []; }).join(' ');
  const failed = useRemoteImagesFailed(missing);
  if (!missing) return null;
  return <View style={[p.noPic, { top }]} accessibilityLiveRegion="polite"><Text style={p.noPicText} numberOfLines={1}>{failed ? PICTURE_FAILED : PICTURE_LOADING}</Text></View>;
}

const p = StyleSheet.create({
  scene: { borderRadius: 24, overflow: 'hidden', backgroundColor: scene.wall },
  server: { position: 'absolute', alignItems: 'center', justifyContent: 'flex-end' },
  serverBubble: { position: 'absolute', top: 8, right: 8 },
  customer: { position: 'absolute', left: 8, top: 8, flexDirection: 'row', alignItems: 'flex-start', gap: 6 },
  bubble: { minHeight: BUBBLE, minWidth: BUBBLE_MIN, alignSelf: 'stretch', borderRadius: 24, backgroundColor: d.surface, flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 12, shadowColor: d.shadow, shadowOpacity: .18, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 3 },
  bubbleOn: { backgroundColor: d.purple },
  // The sound line keeps the bubble at BUBBLE; the opened lines make it as tall as they need (a `height: undefined` over a
  // fixed height stayed fixed on the web and cut the customer's two lines, 19 Dec 2026).
  bubbleLine: { height: BUBBLE },
  bubbleText: { paddingVertical: 6, paddingHorizontal: 10 },
  line: { color: d.ink, fontSize: 14, lineHeight: 18, ...font.extrabold, flexShrink: 1 },
  tail: { position: 'absolute', left: '50%', bottom: -7, marginLeft: -7, width: 0, height: 0, borderLeftWidth: 7, borderRightWidth: 7, borderTopWidth: 7,
    borderLeftColor: 'transparent', borderRightColor: 'transparent', borderTopColor: d.surface },
  tailOn: { borderTopColor: d.purple },
  // The customer's bubble points to their face (left), not down.
  tailLeft: { left: -6, top: 17, bottom: undefined, marginLeft: 0, borderTopWidth: 7, borderBottomWidth: 7, borderRightWidth: 7, borderLeftWidth: 0,
    borderTopColor: 'transparent', borderBottomColor: 'transparent', borderRightColor: d.surface },
  tailLeftOn: { borderRightColor: d.purple },
  tag: { position: 'absolute', height: TAG_H, borderRadius: 13, backgroundColor: d.surface, borderWidth: 1.5, borderColor: d.borderStrong, alignItems: 'center', justifyContent: 'center',
    shadowColor: d.shadow, shadowOpacity: .12, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  tagOn: { backgroundColor: d.purple, borderColor: d.purple },
  tagText: { color: d.ink, fontSize: 14, lineHeight: 18, ...font.extrabold },
  noPic: { position: 'absolute', left: 8, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: d.surface },
  noPicText: { color: d.inkSoft, fontSize: 13, lineHeight: 17, ...font.semibold },
  side: { flex: 1, alignItems: 'flex-end' },
  dock: { position: 'absolute', left: 10, right: 10, bottom: 8, height: 62, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tray: { width: TRAY_W, height: 62 },
  plate: { position: 'absolute', left: 0, right: 0, bottom: 0 },
});
