// Talking face (16 Dec 2026, docs/ekran-v2/vizual/agiz/PLAN.md; owner: “Rive istəmirəm, öz imkanlarımızla”, “bilinməsin”).
// The character's calm head-and-shoulders picture with drawn layers over it, nothing else (no new package):
//  - mouth: while the character's own recording plays, the shape for its time comes from src/data/lipSync.ts
//    (letters made on the computer by scripts/lipsync.py); shapes are swapped, never cross-faded (a fade of two
//    different mouths showed a “double mouth” in the demo);
//  - eyes: a blink every 2.5–5 s, about one in four double; closed for 100 ms, swapped, never faded (İlora, Lamir: the
//    face's blink layer; the pictured strangers — waiter, Nora, colleague: their table pose's eye layer, PoseLayers);
//  - breathing: the picture grows 1 % in height and back, its bottom edge fixed, 3.6 s;
//  - smile: after a correct answer the smile layer replaces the mouth;
//  - listening (owner's listen pictures, 18 Dec 2026): while someone else speaks (another person at the L1 table) or the
//    learner records (S1, S2, S3), the listening brows, eyes and mouth (two layers over the table pose, ListenLayers).
//    Never while the person's own line plays or smiles; while it blinks, the closed eyes replace the listening eyes (the
//    brows and mouth stay) — never two eye drawings. It comes 150–450 ms after the cue and stays 400–800 ms after it.
// Nobody moves in step with anyone (owner, 18 Dec 2026): each face has its own blink gaps, its own breath length
// (3.3–4.0 s) and start, and its own listening onset.
// Reduce motion on: the face stays still (no mouth, blink or breathing). Pictures: scripts/build-talking-faces.py.
import { Image } from 'expo-image';
import { useContext, useEffect, useId, useMemo, useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withTiming } from 'react-native-reanimated';
import { LIP_SYNC, type LipRole } from '../../data/lipSync';
import { TALKING_FACES, type FaceLayer, type FaceLayerName } from '../../data/talkingFaces';
import { audioTimeOf, ownAudioFor } from '../../utils/lessonAudio';
import { audioKey } from '../../utils/voiceRole';
import { ART_MID, ArtReport, useArtFit } from './fit';
import { DenseFit } from './parts';
import { HANDS_X, TableFront, tableUnder } from './screens/TableScene';
import { TABLE_ART, TABLE_RATIO, type ArtLayer } from '../../data/screens/tableArt';
import { GIVE_ART_VOICE } from '../../data/screens/giveArt';
import type { StrangerArt } from '../../data/screens/speakScene';
import { PIC_W } from './TaskScreens';
import { d, font, overlay } from './theme';
import { Text } from '../AppText';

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

/** The face's life, shared by the close face (TalkingFace), the partner at the table (TableFace), the S3 stranger and
 *  the three people at the L1 table: the mouth for the recording's time, blinks, breathing (`sz`: the drawn picture's
 *  height, for the 0.5 % lift) and the smile. `breathDelay` (ms): where several people sit together (L1), each starts
 *  breathing at its own moment, so the three never rise and fall as one. */
export function useFace(role: LipRole, text: string, playing: boolean, smile: boolean | undefined, sz: number, breathDelay = 0, listening = false) {
  const still = useReducedMotion();
  const steps = useMemo(() => expand(LIP_SYNC[audioKey(text)]?.[role]), [text, role]);

  // Mouth: read the recording's time ~30 times a second while something plays; change state only on a new shape.
  // The character's own file is looked up at every play, not once: a Bölmə 5+ file downloaded while the card is open
  // is found. Narrator or another voice playing → audioTimeOf gives null → mouth closed.
  const [shape, setShape] = useState('X');
  const live = playing && !still && steps.length > 0;
  useEffect(() => {
    if (!live) return;
    const source = ownAudioFor(text, role);
    const id = setInterval(() => {
      const t = audioTimeOf(source);
      setShape(t === null ? 'X' : steps[Math.floor(t / STEP_S)] ?? 'X');
    }, 33);
    return () => { clearInterval(id); setShape('X'); }; // the next play starts closed, never with the last shape
  }, [live, steps, text, role]);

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

  // Breathing: 1 % taller and back, bottom edge fixed; each face its own half-breath (1650–2000 ms) and start (+0–600 ms).
  const breath = useSharedValue(0);
  const [own] = useState(() => ({ half: 1650 + Math.random() * 350, start: Math.random() * 600, on: 150 + Math.random() * 300, off: 400 + Math.random() * 400 }));
  useEffect(() => {
    if (still) { cancelAnimation(breath); breath.value = 0; return; }
    const cycle = withRepeat(withTiming(1, { duration: own.half, easing: Easing.inOut(Easing.sin) }), -1, true);
    breath.value = withDelay(breathDelay + own.start, cycle);
    return () => cancelAnimation(breath);
  }, [still, breath, breathDelay, own]);
  const breathe = useAnimatedStyle(() => ({ transform: [{ translateY: -0.005 * sz * breath.value }, { scaleY: 1 + 0.01 * breath.value }] }));

  // Listening: on a moment after the cue, off a moment after it ends (a short pause between two lines keeps it).
  const want = listening && !still && !playing && !smile;
  const [heard, setHeard] = useState(false);
  useEffect(() => {
    if (want === heard) return;
    const id = setTimeout(() => setHeard(want), want ? own.on : own.off);
    return () => clearTimeout(id);
  }, [want, heard, own]);

  const now = live ? shape : 'X'; // a stale shape from the last line never shows once the sound stops
  const mouth: FaceLayerName | null = smile ? 'smile' : now === 'X' ? null : (now as FaceLayerName);
  // Their own line or the smile ends the listening at once (never a listening mouth under a talking one).
  const listen = heard && !playing && !smile && !still && mouth === null;
  return { mouth, closed, breathe, listen };
}

/** The layers over the face, `sz` = the side of the picture's top square (the base picture itself, or the table pose's
 *  width: both are the same HD art, the table pose the whole 2:3 canvas). Every layer stays mounted (opacity 0), so a new
 *  shape never waits for its picture to load. */
export function FaceLayers({ face, mouth, closed, sz }: { face: (typeof TALKING_FACES)[Who]; mouth: FaceLayerName | null; closed: boolean; sz: number }) {
  const layer = (name: FaceLayerName, on: boolean, l: FaceLayer = face[name]) => (
    <Image key={name} source={l.src} contentFit="fill" accessible={false}
      style={{ position: 'absolute', left: l.x * sz, top: l.y * sz, width: l.w * sz, height: l.h * sz, opacity: on ? 1 : 0 }} />
  );
  return <>{MOUTHS.map(m => layer(m, mouth === m))}{layer('smile', mouth === 'smile')}{layer('blink', closed)}</>;
}

/** A pictured stranger's table pose (TABLE_ART): its open mouth while its own recording plays, and its closed eyes
 *  (the owner's blink pictures, 18 Dec 2026, eyes only) while it blinks — two separate layers, inside the same breathing
 *  picture, both always mounted (opacity 0), so neither waits to load and neither moves the face. */
export function PoseLayers({ pose, mouth, closed, w, h }: { pose: (typeof TABLE_ART)[keyof typeof TABLE_ART]; mouth: boolean; closed: boolean; w: number; h: number }) {
  const layer = (l: { src: number; x: number; y: number; w: number; h: number }, on: boolean) => <Image source={l.src} contentFit="fill" accessible={false}
    style={{ position: 'absolute', left: l.x * w, top: l.y * h, width: l.w * w, height: l.h * h, opacity: on ? 1 : 0 }} />;
  return <>{layer(pose.talk, mouth)}{pose.blink ? layer(pose.blink, closed) : null}</>;
}

/** The listening face over a table pose (TABLE_ART `listen` + `listenEyes`, fractions of the pose): brows and mouth
 *  while `on`; the listening eyes while `on` and the eyes are open (a blink draws the pose's own closed eyes instead).
 *  No `listenEyes` (Ali: his listening picture keeps the pose's own eyes): only brows and mouth; the blink still closes
 *  the pose's eyes. All always mounted (opacity 0), so none waits to load and none moves the face. Drawn under the mouth / eye layers. */
export function ListenLayers({ pose, on, closed, w, h }: { pose: { listen?: ArtLayer; listenEyes?: ArtLayer } | undefined; on: boolean; closed: boolean; w: number; h: number }) {
  if (!pose?.listen) return null;
  const layer = (l: ArtLayer, show: boolean) => <Image source={l.src} contentFit="fill" accessible={false}
    style={{ position: 'absolute', left: l.x * w, top: l.y * h, width: l.w * w, height: l.h * h, opacity: show ? 1 : 0 }} />;
  return <>{layer(pose.listen, on)}{pose.listenEyes ? layer(pose.listenEyes, on && !closed) : null}</>;
}

/** `video` (S1 video call, owner's S1 task 17 Dec 2026): the same live face, full width, with the call's marks — a
 *  “Video zəng” label and a small “Sən” window in the corner (no real camera: a still placeholder). */
export function TalkingFace({ who, text, playing, smile, video }: { who: Who; text: string; playing: boolean; smile?: boolean; video?: boolean }) {
  const face = TALKING_FACES[who];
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
  const { mouth, closed, breathe } = useFace(ROLE[who], text, playing, smile, sz);
  if (hidden) return null;
  return <View onLayout={onLayout} style={[s.panel, video && s.video, { height: h }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
    <Animated.View style={[{ width: sz, height: sz, position: 'absolute', top: 0 }, breathe]}>
      <Image source={face.base} style={StyleSheet.absoluteFill} contentFit="fill" accessible={false} />
      <FaceLayers face={face} mouth={mouth} closed={closed} sz={sz} />
    </Animated.View>
    {video ? <>
      <View style={s.live}><View style={s.liveDot} /><Text style={s.liveText}>Video zəng</Text></View>
      <View style={[s.pip, { width: Math.round(h * 0.26), height: Math.round(h * 0.34) }]}><Text style={s.pipText}>Sən</Text></View>
    </> : null}
  </View>;
}

/** S1 “Danış”, face to face (owner's S1 task, 17 Dec 2026; QERARLAR 5: the medium plan until the close HD art): the
 *  partner sits across the table in a real place — the place picture behind, the table pose (the same HD art as the
 *  talking face, so the same mouth, blink and smile layers fit it) and the shared table in front, the hands resting on
 *  its edge. Full height SCENE_FACE_H at art 1; it shrinks with the other pictures and, with the keyboard open, to
 *  KEYBOARD_FACE_H — it never goes away (owner: the face shrinks, never vanishes). */
export const SCENE_FACE_H = 250, KEYBOARD_FACE_H = 112;
const FACE_TABLE_TOP = 30, FACE_TABLE_MIN = 18, FACE_TOP = 6;
/** `who`: İlora / Lamir (their HD table pose, with every face layer) or a pictured stranger (SPEAK_STRANGER, e.g. the
 *  café's waiter: the table pose, its one open-mouth layer, shown while the recording's timeline is not closed — the
 *  timeline comes from the real recording in the pose's own voice, GIVE_ART_VOICE / scripts/lib/lipsync-scene.json —
 *  and its closed-eyes layer; no smile layer). */
export function TableFace({ who, text, playing, smile, place, keyboard, listening }: { who: 'G' | 'B' | StrangerArt; text: string; playing: boolean; smile?: boolean; place: number; keyboard?: boolean; /** the learner is recording */ listening?: boolean }) {
  const stranger = who !== 'G' && who !== 'B';
  const pose = TABLE_ART[who === 'G' ? 'ilora' : who === 'B' ? 'lamir' : who];
  const art = useArtFit();
  const report = useContext(ArtReport); const key = useId();
  useEffect(() => () => report?.(key, 0), [report, key]);
  const [w, setW] = useState(0);
  const onLayout = (e: LayoutChangeEvent) => {
    setW(e.nativeEvent.layout.width);
    // With the keyboard open its height is fixed, not the fitting's to shrink.
    if (!keyboard) report?.(key, e.nativeEvent.layout.height / Math.max(art, 0.01));
  };
  useEffect(() => { if (keyboard) report?.(key, 0); }, [keyboard, report, key]);
  const h = keyboard ? KEYBOARD_FACE_H : Math.round(SCENE_FACE_H * art);
  const top = Math.max(FACE_TABLE_MIN, Math.round(FACE_TABLE_TOP * h / SCENE_FACE_H));
  // The pose's bottom rows are the fingertips: they rest on the table's edge (1 pt under it), all fingers seen.
  const ph = h - top - FACE_TOP + 1, pw = Math.round(ph * TABLE_RATIO);
  const { mouth, closed, breathe, listen } = useFace(stranger ? GIVE_ART_VOICE[who] : ROLE[who], text, playing, stranger ? false : smile, ph, 0, listening);
  return <View onLayout={onLayout} style={[s.scene, { height: h }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
    <Image source={place} style={StyleSheet.absoluteFill} contentFit="cover" accessible={false} />
    <Animated.View style={[{ position: 'absolute', width: pw, height: ph, top: FACE_TOP, left: Math.round((w - pw) / 2) }, breathe]}>
      <Image source={pose.src} style={StyleSheet.absoluteFill} contentFit="fill" accessible={false} />
      <ListenLayers pose={pose} on={listen} closed={closed} w={pw} h={ph} />
      {stranger
        ? <PoseLayers pose={pose} mouth={Boolean(mouth)} closed={closed} w={pw} h={ph} />
        : <FaceLayers face={TALKING_FACES[who]} mouth={mouth} closed={closed} sz={pw} />}
    </Animated.View>
    {w > 0 ? <TableFront w={w} table={tableUnder(w, top, (w - pw) / 2 + HANDS_X[0] * pw, (w - pw) / 2 + HANDS_X[1] * pw)} /> : null}
  </View>;
}

/** S1.novbe “Növbə sənindir” (Faza 1, d4_c08): two people side by side at one table in a real place — the same parts
 *  as TableFace (the place picture, the HD table poses with their own face layers, the shared table with the hands on
 *  its edge), at the same height, so the scene is as big as the one-person table. Each person's mouth moves only while
 *  their own recording plays (`lines[i]`: the line they say now); the first one (who then turns to the learner) smiles
 *  after a right answer. Every pose keeps its own pixel size: none is stretched or cut. */
export function TableTwo({ arts, lines, voices, playing, smile, place, keyboard }: { arts: [keyof typeof TABLE_ART, keyof typeof TABLE_ART];
  lines: [string, string]; voices: [LipRole, LipRole]; playing: boolean; smile?: boolean; place: number; keyboard?: boolean }) {
  const art = useArtFit();
  const report = useContext(ArtReport); const key = useId();
  useEffect(() => () => report?.(key, 0), [report, key]);
  const [w, setW] = useState(0);
  const onLayout = (e: LayoutChangeEvent) => {
    setW(e.nativeEvent.layout.width);
    if (!keyboard) report?.(key, e.nativeEvent.layout.height / Math.max(art, 0.01));
  };
  useEffect(() => { if (keyboard) report?.(key, 0); }, [keyboard, report, key]);
  const h = keyboard ? KEYBOARD_FACE_H : Math.round(SCENE_FACE_H * art);
  const top = Math.max(FACE_TABLE_MIN, Math.round(FACE_TABLE_TOP * h / SCENE_FACE_H));
  // Both poses at the one-person table's size while two fit side by side (a gap of TWO_GAP of the width between them);
  // on a narrow scene both shrink alike and sit a little lower behind the table (their hands still on its edge).
  const ph0 = h - top - FACE_TOP + 1;
  const pw = Math.min(Math.round(ph0 * TABLE_RATIO), Math.floor((w * (1 - TWO_GAP)) / 2));
  const ph = Math.round(pw / TABLE_RATIO);
  const lefts = [Math.round(w / 2 - w * TWO_GAP / 2 - pw), Math.round(w / 2 + w * TWO_GAP / 2)];
  const poseTop = h - top + 1 - ph;
  return <View onLayout={onLayout} style={[s.scene, { height: h }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
    <Image source={place} style={StyleSheet.absoluteFill} contentFit="cover" accessible={false} />
    {w > 0 ? [0, 1].map(i => <Seat key={i} art={arts[i]} line={lines[i]} voice={voices[i]} playing={playing} smile={i === 0 ? smile : false}
      left={lefts[i]} top={poseTop} w={pw} h={ph} breathDelay={i * TWO_BREATH} />) : null}
    {w > 0 ? <TableFront w={w} table={tableUnder(w, top, lefts[0] + HANDS_X[0] * pw, lefts[1] + HANDS_X[1] * pw)} /> : null}
  </View>;
}
/** The gap between the two people at TableTwo, as a share of the scene's width. */
const TWO_GAP = 0.04;
/** The second person starts breathing this much later (ms), so the two never rise and fall as one (as L1). */
const TWO_BREATH = 1100;
export function Seat({ art, line, voice, playing, smile, left, top, w, h, breathDelay }: { art: keyof typeof TABLE_ART; line: string; voice: LipRole; playing: boolean; smile?: boolean; left: number; top: number; w: number; h: number; breathDelay: number }) {
  const pose = TABLE_ART[art];
  const who = art === 'ilora' ? 'G' : art === 'lamir' ? 'B' : undefined;
  const { mouth, closed, breathe } = useFace(voice, line, playing, who ? smile : false, h, breathDelay);
  return <Animated.View style={[{ position: 'absolute', width: w, height: h, top, left }, breathe]}>
    <Image source={pose.src} style={StyleSheet.absoluteFill} contentFit="fill" accessible={false} />
    {who ? <FaceLayers face={TALKING_FACES[who]} mouth={mouth} closed={closed} sz={w} /> : <PoseLayers pose={pose} mouth={Boolean(mouth)} closed={closed} w={w} h={h} />}
  </Animated.View>;
}

/** V2 S3 “Mini dialoq” (approved mockup v3/S3.html .pfw/.pfi): the pictured stranger standing in the scene's left window,
 *  waist up — the table pose drawn `height` tall (the table edge and hands fall below the scene), with its one open-mouth
 *  layer while its own recording's timeline is not closed, its blinks and the same breathing as every talking face. */
export function StrangerPose({ art, text, playing, height, left, top, listening }: { art: StrangerArt; text: string; playing: boolean; height: number; left: number; top: number; /** the learner is recording */ listening?: boolean }) {
  const pose = TABLE_ART[art], width = Math.round(height * TABLE_RATIO);
  const { mouth, closed, breathe, listen } = useFace(GIVE_ART_VOICE[art], text, playing, false, height, 0, listening);
  return <Animated.View pointerEvents="none" style={[{ position: 'absolute', width, height, top, left: Math.round(left - width / 2) }, breathe]}>
    <Image source={pose.src} style={StyleSheet.absoluteFill} contentFit="fill" accessible={false} />
    <ListenLayers pose={pose} on={listen} closed={closed} w={width} h={height} />
    <PoseLayers pose={pose} mouth={Boolean(mouth)} closed={closed} w={width} h={height} />
  </Animated.View>;
}

const s = StyleSheet.create({
  panel: { width: PIC_W, maxWidth: '100%', alignSelf: 'center', alignItems: 'center', borderRadius: 22, overflow: 'hidden', backgroundColor: d.purpleSoft },
  scene: { alignSelf: 'stretch', borderRadius: 22, overflow: 'hidden', backgroundColor: d.purpleSoft },
  video: { width: '100%', backgroundColor: d.lavenderMist },
  live: { position: 'absolute', left: 10, top: 10, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: overlay.label },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: d.actionLight },
  liveText: { color: '#fff', fontSize: 13, lineHeight: 17, ...font.semibold },
  pip: { position: 'absolute', right: 10, bottom: 10, borderRadius: 12, borderWidth: 2, borderColor: '#fff', backgroundColor: d.purple, alignItems: 'center', justifyContent: 'center' },
  pipText: { color: '#fff', fontSize: 14, lineHeight: 18, ...font.semibold },
});
