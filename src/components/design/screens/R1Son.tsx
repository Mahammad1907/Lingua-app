// V2 R1 “Son vəziyyət” — read the messages, act on the LAST plan (Faza 2, package B; pilot u6d8_c10). Reading only (R1
// rule): nothing is heard before the answer. Someone writes to the learner and changes their mind once; the learner
// stands at the counter and puts on the tray the one thing the last message asks for. Graded as a choice of the thing
// (gradeChoice).
//  • The chat: the app's own interface (a card with the writer's portrait and the bubbles; the learner's own line on the
//    right). It keeps its size; the scene under it shrinks first (rule 9).
//  • The scene: a place of the shared library (bg_cafe_counter / bg_office) seen close at the counter — no person behind
//    it (L1 “Hazırla” shows the Kafe işçisi at the same counter; here the camera is on the things) — the counter's front
//    (N1 table_front_wood) with the things standing on it, each with its English name on a tag, and the learner's tray
//    (N3). The things are the existing HD pictures (L1 tea cup / water glass inside the app; Bölmə 6's coffee and sandwich
//    downloaded — a picture not on the phone leaves its tag alone, with “Yüklənir…” / “Şəkil yüklənmədi.”; nothing is
//    blocked or graded by a picture). Nothing is code-drawn (AGENTS 24). Tap a thing: it goes on the tray (L1 GiveItem's
//    arc and contact shadow); tap another: they change places; tap the one on the tray: it goes back.
import { Image } from 'expo-image';
import { useContext, useId, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../../AppText';
import type { ChoiceTask } from '../../../data/designLessonTypes';
import { R1_SON_ITEMS, type SonItem } from '../../../data/screens/r1SonArt';
import { TABLE_PLACE, TRAY_PLATE } from '../../../data/screens/tableArt';
import { resolveNames } from '../../../config/characters';
import { PICTURE_FAILED, PICTURE_LOADING, useRemoteImage, useRemoteImagesFailed } from '../../../utils/remoteImages';
import { ART_MIN, useArtFit, useArtLayout } from '../fit';
import { DenseFit } from '../parts';
import { RemoteImage } from '../RemoteImage';
import { Avatar, TapText } from '../TaskScreens';
import { d, font, scene } from '../theme';
import { GiveItem } from './L1Boards';
import { TableFront, tableShape } from './TableScene';

/** The scene at art 1 and its smallest (the things and their tags still clear over the tray). */
const SCENE_H = 236, MIN_H = 170;
/** From the bottom: the tray row (DOCK), the tags (TAG_H) under the things, then the counter's edge. */
const DOCK = 74, TAG_H = 26, TAG_GAP = 2, ITEM_SINK = 14;
const TABLE_TOP = DOCK + TAG_H + 12;
/** The things' sizes: R1_SON_ITEMS[x].w is a share of UNIT, a share of the scene's width (close camera: about twice L1
 *  “Hazırla”'s things), never taller than the room over the counter. */
const UNIT = 0.42;
const TRAY_W = 120, TRAY_FOOT = 8 + 9;

/** The chat: the writer's lines on the left, the learner's own on the right. */
function Chat({ task }: { task: ChoiceTask }) {
  const dense = useContext(DenseFit);
  const c = task.lastPick!;
  // Compact (dense, a 360×640 phone with the result panel up): tighter rows, the same letters.
  return <View style={[s.chat, dense && { paddingVertical: 5, gap: 3 }]}>
    <View style={s.head}><Avatar who={c.from} size={dense ? 24 : 28} /><Text style={s.headName}>{resolveNames(c.name)}</Text></View>
    {c.lines.map((l, i) => <View key={i} style={[s.msg, l.mine ? s.mine : s.theirs, dense && { paddingVertical: 2 }]}
      accessible accessibilityLabel={`${l.mine ? 'Sən' : resolveNames(c.name)}: ${l.text}`}>
      <Text style={[s.msgText, l.mine && { color: d.surface }, dense && { lineHeight: 19 }]}>{l.text}</Text>
    </View>)}
  </View>;
}

/** One line when a thing's picture is not on the phone (offline, or not arrived yet): the task goes on with the tags. */
function NoPicture({ items }: { items: SonItem[] }) {
  // One hook per downloaded thing of R1_SON_ITEMS (a fixed list), whatever this counter holds.
  const coffee = useRemoteImage('coffee_black'), sandwich = useRemoteImage('sandwich_plate'), salad = useRemoteImage('salad_bowl');
  const have: Record<string, string | undefined> = { coffee_black: coffee, sandwich_plate: sandwich, salad_bowl: salad };
  const missing = items.flatMap(i => { const a = R1_SON_ITEMS[i]; return 'remote' in a && !have[a.remote] ? [a.remote] : []; }).join(' ');
  const failed = useRemoteImagesFailed(missing);
  if (!missing) return null;
  return <View style={s.noPic} accessibilityLiveRegion="polite"><Text style={s.noPicText} numberOfLines={1}>{failed ? PICTURE_FAILED : PICTURE_LOADING}</Text></View>;
}

/** `choice` = the thing on the tray (''), `shown` = the things still on (Kömək), `mark` the verdict on the tray's thing,
 *  `rightMark` the right thing (outlined after a practice miss / a wrong answer with no practice). */
export function LastPickBoard({ task, choice, onPick, shown, mark, rightMark, disabled }: {
  task: ChoiceTask; choice: string; onPick: (v: string) => void; shown: string[]; mark?: 'correct' | 'wrong'; rightMark?: string; disabled?: boolean;
}) {
  const art = useArtFit(); const onArt = useArtLayout(); const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [w, setW] = useState(0);
  const height = Math.max(MIN_H, Math.round(SCENE_H * Math.max(art, ART_MIN)));
  const items = task.options as SonItem[];
  const table = tableShape(w, TABLE_TOP);
  const room = height - TABLE_TOP - 8; // over the counter, under the scene's top
  const unit = Math.min(w * UNIT, ...items.map(i => room / (R1_SON_ITEMS[i].w * R1_SON_ITEMS[i].ratio)));
  const slot = (k: number) => (w * (k + 0.5)) / items.length;
  const counterAt = (k: number, i: SonItem) => ({ cx: slot(k), bottom: table.top - table.dip(slot(k)) - ITEM_SINK, w: unit * R1_SON_ITEMS[i].w });
  // On the tray: the same thing, at most as tall as the tray row allows.
  const trayAt = (i: SonItem) => { const a = R1_SON_ITEMS[i]; const tw = Math.min(unit * a.w, (DOCK - TRAY_FOOT - 4) / a.ratio, TRAY_W - 20); return { cx: w / 2, bottom: TRAY_FOOT, w: tw }; };
  return <View style={{ gap: 8 }}>
    <Chat task={task} />
    <View onLayout={e => { onArt?.(e); setW(e.nativeEvent.layout.width); }} style={[s.scene, { height }]}>
      <Image source={TABLE_PLACE[task.lastPick!.place]} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition={{ left: '50%', top: '52%' }} accessible={false} />
      <TableFront w={w} table={table} />
      <NoPicture items={items} />
      {w > 0 ? items.map((i, k) => {
        const on = choice === i, off = !shown.includes(i);
        const state = on && mark === 'wrong' ? 'bad' : on && mark === 'correct' ? 'ok' : on ? 'on' : rightMark === i ? 'miss' : '';
        const at = counterAt(k, i); const tw = Math.min(w / items.length - 6, 96);
        return <Pressable key={i} accessibilityRole="button" accessibilityState={{ selected: on, disabled: disabled || off }}
          accessibilityLabel={`${i} — ${R1_SON_ITEMS[i].az}. ${on ? 'Sinidədir. Geri qoy' : 'Siniyə qoy'}${state === 'bad' ? ', səhv' : state === 'ok' ? ', düzdür' : state === 'miss' ? ', düzü budur' : ''}`}
          disabled={disabled || off} onPress={() => onPick(on ? '' : i)} hitSlop={{ top: 40, bottom: 6 }}
          style={[s.tag, { left: at.cx - tw / 2, width: tw, bottom: at.bottom - TAG_H - TAG_GAP }, off && { opacity: 1 - scene.offOpacity },
            state === 'on' && s.tagOn, state === 'ok' && { borderColor: d.green, backgroundColor: d.greenSoft }, state === 'bad' && { borderColor: d.red, backgroundColor: d.redSoft },
            state === 'miss' && { borderStyle: 'dashed', borderColor: d.green }]}>
          <TapText text={i} style={[s.tagText, state === 'on' && { color: d.surface }, state === 'ok' && { color: d.greenText }, state === 'bad' && { color: d.redText }]} freshOnly />
        </Pressable>;
      }) : null}
      <View pointerEvents="none" accessible accessibilityLabel={choice ? `Sinidə: ${R1_SON_ITEMS[choice as SonItem]?.az ?? choice}` : 'Sini boşdur'} style={s.tray}>
        <Image source={TRAY_PLATE.src} style={[s.plate, { height: TRAY_W * TRAY_PLATE.ratio }]} contentFit="contain" accessible={false} />
      </View>
      {w > 0 ? items.map((i, k) => {
        const a = R1_SON_ITEMS[i], off = !shown.includes(i), on = choice === i;
        return <View key={i} pointerEvents="none" style={[StyleSheet.absoluteFill, off && { opacity: 1 - scene.offOpacity }]}>
          <GiveItem src={'src' in a ? a.src : 0} ratio={a.ratio} id={`${id}${k}`} owner={on ? 'tray' : 'counter'} rest={on ? trayAt(i) : counterAt(k, i)}>
            {'remote' in a ? <RemoteImage id={a.remote} style={StyleSheet.absoluteFill} /> : undefined}
          </GiveItem>
        </View>;
      }) : null}
    </View>
  </View>;
}

const s = StyleSheet.create({
  chat: { backgroundColor: d.surface, borderRadius: 22, paddingHorizontal: 10, paddingVertical: 8, gap: 6, borderWidth: 1, borderColor: '#E4E1EE', shadowColor: d.shadow, shadowOpacity: .08, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headName: { fontSize: 16, fontWeight: '800', color: d.ink },
  msg: { maxWidth: '82%', borderRadius: 18, paddingVertical: 6, paddingHorizontal: 12 },
  theirs: { alignSelf: 'flex-start', backgroundColor: '#F6F4FB', borderBottomLeftRadius: 6 },
  mine: { alignSelf: 'flex-end', backgroundColor: d.purple, borderBottomRightRadius: 6 },
  msgText: { fontSize: 17, lineHeight: 22, fontWeight: '700', color: d.ink },
  scene: { borderRadius: 24, overflow: 'hidden', backgroundColor: scene.wall },
  tag: { position: 'absolute', height: TAG_H, borderRadius: 13, backgroundColor: d.surface, borderWidth: 1.5, borderColor: d.borderStrong, alignItems: 'center', justifyContent: 'center',
    shadowColor: d.shadow, shadowOpacity: .12, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  tagOn: { backgroundColor: d.purple, borderColor: d.purple },
  tagText: { color: d.ink, fontSize: 14, lineHeight: 18, ...font.extrabold },
  tray: { position: 'absolute', bottom: 8, left: '50%', marginLeft: -TRAY_W / 2, width: TRAY_W, height: DOCK - 12 },
  plate: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  noPic: { position: 'absolute', left: 8, top: 8, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: d.surface },
  noPicText: { color: d.inkSoft, fontSize: 13, lineHeight: 17, ...font.semibold },
});
