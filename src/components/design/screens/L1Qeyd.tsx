// V2 L1 “Qeyd et” (Faza 2, package A; pilot d1_c07b, CODEX_MUZAKIRE_L1_qeyd.md): someone says one line in a video; the
// learner writes it as the video's subtitle (the lesson's own answer field under the video). Built from approved parts
// only (AGENTS 24, 28.5): the place picture and the seated person with its life (L1 “Kimə?” Person: the mouth moves only
// while their own recording plays, the eyes blink, the picture breathes), the shared table edge in front (TableScene),
// the app's ▶ SoundButton, GlowLine and speed pill. A close camera (one person, bigger than at L1's table of three).
//  • The subtitle strip at the video's foot shows what the learner types, as it is typed (nothing before: no “…”).
//  • Nothing English is shown before the answer: the line is only heard.
import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '../../AppText';
import type { GivePerson, WriteTask } from '../../../data/designLessonTypes';
import { TABLE_PLACE, TABLE_PX, TABLE_RATIO } from '../../../data/screens/tableArt';
import { ART_MIN, PX_TARGET, useArtFit, useArtLayout } from '../fit';
import GlowLine from '../GlowLine';
import { SpeedPill } from '../parts';
import { SoundButton } from '../TaskScreens';
import { d, font, overlay } from '../theme';
import { Person, Tick } from './L1Boards';
import { HANDS_X, TableFront, tableUnder } from './TableScene';

/** Video height at art 1 and the smallest that still shows the face and the strip. */
const SCENE_H = 250, MIN_H = 190;
/** The table's edge (the fingertips) over the video's foot: above the subtitle strip (STRIP + its margin). */
const STRIP = 46, TABLE_TOP = STRIP + 14;

export function CaptionBoard({ task, line, typed, playing, heard, onPlay, rate, onRate }: {
  task: WriteTask & { caption: NonNullable<WriteTask['caption']> };
  /** What is said (the task's audio). */ line: string;
  /** The learner's subtitle as typed. */ typed: string;
  playing: boolean; /** Heard to the end once (✓). */ heard: boolean;
  onPlay: () => void; rate: number; onRate: () => void;
}) {
  const art = useArtFit(); const onArt = useArtLayout();
  const [w, setW] = useState(0);
  const c = task.caption;
  const height = Math.max(MIN_H, Math.round(SCENE_H * Math.max(art, ART_MIN)));
  // The person: from the top margin to the table, never larger than their picture stays sharp, nor wider than the video.
  const figH = Math.max(0, Math.min(height - 10 - TABLE_TOP, TABLE_PX / PX_TARGET * 1.6, (w - 16) / TABLE_RATIO));
  const figW = figH * TABLE_RATIO;
  const cx = w / 2;
  const table = tableUnder(w, TABLE_TOP, cx - figW / 2 + HANDS_X[0] * figW, cx - figW / 2 + HANDS_X[1] * figW);
  const who: GivePerson = { label: c.title, art: c.art, voice: c.voice, line };
  return <View onLayout={e => { onArt?.(e); setW(e.nativeEvent.layout.width); }} style={[v.scene, { height }]}>
    <Image source={TABLE_PLACE[c.place]} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition={{ left: '50%', top: '55%' }} accessible={false} />
    {w > 0 ? <View pointerEvents="none" style={[v.person, { left: cx - figW / 2, width: figW, bottom: table.top - 1 }]}>
      <Person p={who} text={line} playing={playing} off={false} w={figW} h={figH} breathDelay={0} />
    </View> : null}
    <TableFront w={w} table={table} />
    {/* The video's title and the speed, over the picture's top corners. */}
    <View style={v.top} pointerEvents="box-none">
      <View style={v.title}><Text style={v.titleText} numberOfLines={1}>{c.title}</Text></View>
      <SpeedPill rate={rate} onRate={onRate} />
    </View>
    {/* The subtitle strip: ▶ (the video plays its line), then the learner's subtitle as typed — or, before it, the sound line. */}
    <View style={v.strip}>
      <SoundButton size={36} playing={playing} label="Videonu dinlə" onPress={onPlay} />
      {typed.trim()
        ? <Text style={v.sub} numberOfLines={2} accessibilityLabel={`Altyazı: ${typed}`}>{typed}</Text>
        : <View style={{ flex: 1, minWidth: 0 }}><GlowLine active={playing} rate={rate} height={26} /></View>}
      {heard ? <Tick /> : null}
    </View>
  </View>;
}

const v = StyleSheet.create({
  scene: { borderRadius: 24, overflow: 'hidden', backgroundColor: d.ink },
  person: { position: 'absolute', alignItems: 'center', justifyContent: 'flex-end' },
  top: { position: 'absolute', left: 10, right: 10, top: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  title: { flexShrink: 1, backgroundColor: overlay.label, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  titleText: { color: d.surface, fontSize: 13, lineHeight: 17, ...font.extrabold },
  strip: { position: 'absolute', left: 8, right: 8, bottom: 8, height: STRIP, borderRadius: STRIP / 2, backgroundColor: overlay.label,
    flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 5, paddingRight: 14 },
  sub: { flex: 1, color: d.surface, fontSize: 17, lineHeight: 21, textAlign: 'center', ...font.extrabold },
});
