// Talking face (16 Dec 2026, docs/ekran-v2/vizual/agiz/PLAN.md; owner: “Rive istəmirəm, öz imkanlarımızla”, “bilinməsin”).
// The character's calm head-and-shoulders picture with drawn layers over it, nothing else (no new package):
//  - mouth: while the character's own recording plays, the shape for its time comes from src/data/lipSync.ts
//    (letters made on the computer by scripts/lipsync.py); shapes are swapped, never cross-faded (a fade of two
//    different mouths showed a “double mouth” in the demo);
//  - eyes: a blink every 2.5–5 s, about one in four double; closed for 100 ms, swapped, never faded;
//  - breathing: the picture grows 1 % in height and back, its bottom edge fixed, 3.6 s;
//  - smile: after a correct answer the smile layer replaces the mouth.
// Reduce motion on: the face stays still (no mouth, blink or breathing). Pictures: scripts/build-talking-faces.py.
import { Image } from 'expo-image';
import { useContext, useEffect, useId, useMemo, useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { LIP_SYNC } from '../../data/lipSync';
import { TALKING_FACES, type FaceLayer, type FaceLayerName } from '../../data/talkingFaces';
import { audioTimeOf, ownAudioFor } from '../../utils/lessonAudio';
import { audioKey } from '../../utils/voiceRole';
import { ART_MID, ArtReport, useArtFit } from './fit';
import { DenseFit } from './parts';
import { PIC_W } from './TaskScreens';
import { d } from './theme';

type Who = 'G' | 'B' | 'F';
const ROLE = { G: 'girl', B: 'boy', F: 'friend' } as const;
/** Full height of the face panel; the lesson screen shrinks it with the other pictures when the card does not fit. */
export const FACE_H = 220;
const STEP_S = 0.04; // one timeline letter = 40 ms
const MOUTHS: FaceLayerName[] = ['B', 'A', 'E', 'O', 'F'];
const ZOOM = 1.4;

/** "X1B3O2" → "XBBBOO": one letter per 40 ms step. */
function expand(timeline: string | undefined): string {
  let out = '';
  for (const [, shape, n] of (timeline ?? '').matchAll(/([XBAEOF])(\d+)/g)) out += shape.repeat(Number(n));
  return out;
}

export function TalkingFace({ who, text, playing, smile }: { who: Who; text: string; playing: boolean; smile?: boolean }) {
  const face = TALKING_FACES[who];
  const still = useReducedMotion();
  const art = useArtFit(); const dense = useContext(DenseFit);
  const report = useContext(ArtReport); const key = useId();
  // The last step before scrolling (compact rows on AND pictures below 60 %, e.g. 360×640, 16 Dec 2026): no face —
  // the screen must not scroll (AGENTS 9); the voice row with its round avatar still says who speaks. The hidden face
  // reports height 0, so the fitting never keeps counting it (otherwise it shrank “nothing” for ~1 s).
  const hidden = dense && art < ART_MID - 0.001;
  useEffect(() => { if (hidden) report?.(key, 0); }, [hidden, report, key]);
  // Unmounted (keyboard open) → its height leaves the fitting too; on return it reports again under a new id.
  useEffect(() => () => report?.(key, 0), [report, key]);
  const onLayout = (e: LayoutChangeEvent) => report?.(key, e.nativeEvent.layout.height / Math.max(art, 0.01));
  const h = Math.round(FACE_H * art);
  // Head-and-neck framing: the picture is 1.4× the panel height, top-aligned, so the head fills the panel
  // (the base reaches the chest; the chin sits at ~70 % of it for all three characters).
  const sz = Math.round(h * ZOOM);
  const steps = useMemo(() => expand(LIP_SYNC[audioKey(text)]?.[ROLE[who]]), [text, who]);

  // Mouth: read the recording's time ~30 times a second while something plays; change state only on a new shape.
  // The character's own file is looked up at every play, not once: a Bölmə 5+ file downloaded while the card is open
  // is found. Narrator or another voice playing → audioTimeOf gives null → mouth closed.
  const [shape, setShape] = useState('X');
  const live = playing && !still && steps.length > 0;
  useEffect(() => {
    if (!live) return;
    const source = ownAudioFor(text, ROLE[who]);
    const id = setInterval(() => {
      const t = audioTimeOf(source);
      setShape(t === null ? 'X' : steps[Math.floor(t / STEP_S)] ?? 'X');
    }, 33);
    return () => { clearInterval(id); setShape('X'); }; // the next play starts closed, never with the last shape
  }, [live, steps, text, who]);

  // Blink: random gaps, sometimes twice.
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    if (still) return;
    const own = new Set<ReturnType<typeof setTimeout>>(); // only the timers still waiting
    const later = (ms: number, fn: () => void) => { const id = setTimeout(() => { own.delete(id); fn(); }, ms); own.add(id); };
    const blink = (then: () => void) => { setClosed(true); later(100, () => { setClosed(false); then(); }); };
    const next = () => later(2500 + Math.random() * 2500, () => blink(() => (Math.random() < 0.25 ? later(180, () => blink(next)) : next())));
    next();
    return () => { own.forEach(clearTimeout); own.clear(); setClosed(false); };
  }, [still]);

  // Breathing: 1 % taller and back, bottom edge fixed.
  const breath = useSharedValue(0);
  useEffect(() => {
    if (still) { cancelAnimation(breath); breath.value = 0; return; }
    breath.value = withRepeat(withTiming(1, { duration: 1800, easing: Easing.inOut(Easing.sin) }), -1, true);
    return () => cancelAnimation(breath);
  }, [still, breath]);
  const breathe = useAnimatedStyle(() => ({ transform: [{ translateY: -0.005 * sz * breath.value }, { scaleY: 1 + 0.01 * breath.value }] }));

  const now = live ? shape : 'X'; // a stale shape from the last line never shows once the sound stops
  const mouth: FaceLayerName | null = smile ? 'smile' : now === 'X' ? null : (now as FaceLayerName);
  const layer = (name: FaceLayerName, on: boolean, l: FaceLayer = face[name]) => (
    <Image key={name} source={l.src} contentFit="fill" accessible={false}
      style={{ position: 'absolute', left: l.x * sz, top: l.y * sz, width: l.w * sz, height: l.h * sz, opacity: on ? 1 : 0 }} />
  );
  if (hidden) return null;
  // Every layer stays mounted (hidden with opacity 0), so a new shape never waits for its picture to load.
  return <View onLayout={onLayout} style={[s.panel, { height: h }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
    <Animated.View style={[{ width: sz, height: sz, position: 'absolute', top: 0 }, breathe]}>
      <Image source={face.base} style={StyleSheet.absoluteFill} contentFit="fill" accessible={false} />
      {MOUTHS.map(m => layer(m, mouth === m))}
      {layer('smile', mouth === 'smile')}
      {layer('blink', closed)}
    </Animated.View>
  </View>;
}

const s = StyleSheet.create({
  panel: { width: PIC_W, maxWidth: '100%', alignSelf: 'center', alignItems: 'center', borderRadius: 22, overflow: 'hidden', backgroundColor: d.purpleSoft },
});
