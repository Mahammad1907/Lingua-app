// V2 S1.sekil “Şəkildən de” (Faza 2 C, 19 Dec 2026): the picture only the learner has — a professional prop from the
// shared library (assets/art/props, any course; AGENTS 24) with the task's marks written into its empty boxes. Code
// draws only the marks (UI text), never the object. It shrinks with the lesson's other pictures (the fitting).
import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';
import type { VoiceTask } from '../../../data/designLessonTypes';
import { d, font } from '../theme';
import { useArtFit, useArtLayout } from '../fit';

/** Each picture: its file, its width / height, and its boxes (centre x, centre y as a share of the picture; measured on
 *  the file — code_card_blank.webp 699×350, the boxes' navy borders at x 46–185, 200–336, 350–487, 500–642 and their
 *  middle rows y 181, 179, 177, 175: the card is tilted, -0.75°). */
const SHOWN_ART = {
  codeCard: {
    src: require('../../../../assets/art/props/code_card_blank.webp'), ratio: 699 / 350, tilt: -0.75,
    boxes: [[0.165, 0.517], [0.383, 0.511], [0.599, 0.506], [0.817, 0.5]] as [number, number][], boxW: 0.19, boxH: 0.27,
  },
} satisfies Record<NonNullable<VoiceTask['shown']>['art'], unknown>;

/** Full size at art 1: 280 pt wide (the S1 card's picture width), so 140 pt tall — at the fitting's floor (PIC_READABLE
 *  120) it is still 240 pt wide and every mark reads. */
const FULL_W = 280;

export function S1Shown({ shown, label }: { shown: NonNullable<VoiceTask['shown']>; label: string }) {
  const art = useArtFit(); const onArt = useArtLayout();
  const a = SHOWN_ART[shown.art];
  const w = Math.round(FULL_W * art), h = Math.round(w / a.ratio);
  const size = Math.round(h * a.boxH * 0.62);
  return <View onLayout={onArt} style={[s.wrap, { width: w, height: h }]} accessible accessibilityLabel={label}>
    <Image source={a.src} style={StyleSheet.absoluteFill} contentFit="contain" accessible={false} />
    {shown.marks.map((m, i) => {
      const [x, y] = a.boxes[i];
      const bw = a.boxW * w, bh = a.boxH * h;
      return <View key={i} style={[s.box, { left: x * w - bw / 2, top: y * h - bh / 2, width: bw, height: bh, transform: [{ rotate: `${a.tilt}deg` }] }]}>
        <Text style={[s.mark, { fontSize: size, lineHeight: Math.round(size * 1.15) }]} allowFontScaling={false}>{m}</Text>
      </View>;
    })}
  </View>;
}

const s = StyleSheet.create({
  wrap: { alignSelf: 'center' },
  box: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  mark: { color: d.title, ...font.extrabold, textAlign: 'center' },
});
