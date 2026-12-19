// Faza 2 (paket E): the scene of S2 “Soruş və seç” (S2.sec) and “Soruş və qeyd et” (S2.qeyd). The same ask / answer turn
// as S2.hazirla (useS2Act + askAct.ts, one result: the first graded question); only the scene and the act differ.
//  - Another place, camera and arrangement than S2.hazirla's table (AGENTS 25: no monotony): the partner STANDS in a
//    real place (the party room, the café, the course lounge, the office), seen from the chest up — a closer camera, no
//    table, nothing on it; S2.sec stands them on the right, S2.qeyd on the left (the voice bubble on the other side).
//  - Only existing pictures (AGENTS 24, 26): the place pictures and the pictured strangers' HD table poses with their own
//    mouth / eye / listening layers (TalkingFace StrangerPose — the hands and the table edge stay below the frame). All are
//    inside the app, so offline nothing is missing; the act never looks at a picture.
//  - Nothing gives the answer away: the partner is named by `act.partner.label` (“Yeni tanış”, never her name), the
//    bubble's words stay closed until the end (or opened when the answer's audio failed), the cards / the line to fill are
//    alike for every answer (S2Act's footer, S2NoteField).
import { useContext, useEffect, useId, useState } from 'react';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { Text } from '../../AppText';
import { TABLE_PLACE, TABLE_RATIO } from '../../../data/screens/tableArt';
import { partnerStage, ZOOM } from '../../../utils/screens/askStage';
import { ArtReport, useArtFit } from '../fit';
import { Field, SpeedPill } from '../parts';
import { SoundButton } from '../TaskScreens';
import { KEYBOARD_FACE_H, SCENE_FACE_H, StrangerPose } from '../TalkingFace';
import { d, font } from '../theme';
import type { S2Controller } from './S2Act';
import { canAct } from '../../../utils/screens/askAct';

/** The place pictures (portrait, 2:3): where the partner stands. The party room is R1's (d4_c02, the same party). */
const PLACE = {
  party: require('../../../../assets/screens/r1/bg_party_room.webp'),
  cafe: TABLE_PLACE.cafe, course: TABLE_PLACE.course, office: TABLE_PLACE.office,
} as const;
/** The bubble's ▶ (as S2.hazirla's). */
const BUBBLE_PLAY = 36;

export function S2PartnerStage({ t, playing, recording, rate, onRate, keyboard }: { t: S2Controller; playing: boolean; recording: boolean; rate: number; onRate: () => void; keyboard: boolean }) {
  const { st, aux, act } = t;
  const art = useArtFit();
  const report = useContext(ArtReport); const rid = useId();
  useEffect(() => () => report?.(rid, 0), [report, rid]);
  useEffect(() => { if (keyboard) report?.(rid, 0); }, [keyboard, report, rid]);
  const [w, setW] = useState(0);
  const h = keyboard ? KEYBOARD_FACE_H : Math.round(SCENE_FACE_H * art);
  const L = partnerStage(Math.max(w, 1), h, TABLE_RATIO, t.task.screen === 'S2.sec');
  const who = act.partner!;
  const speaking = st.partnerSpeaking || aux.opening;
  const line = aux.opening ? act.opener ?? '' : st.partnerLine === 'repair' ? act.repair : st.partnerLine === 'thanks' ? act.thanks : act.answer;
  const still = useReducedMotion();
  const zoom = useSharedValue(1);
  useEffect(() => { zoom.value = still ? 1 : withTiming(speaking ? ZOOM : 1, { duration: 450, easing: Easing.inOut(Easing.quad) }); }, [speaking, still, zoom]);
  const zoomStyle = useAnimatedStyle(() => ({ transform: [{ scale: zoom.value }] }));
  // The words: closed until the end (the answer, and the first line — “It's Tbilisi.” would spell the note's answer),
  // opened when the answer's audio failed; “Sorry?” / a repeated greeting is no secret.
  const open = st.phase === 'done' || st.answerShown;
  const bubble = speaking || st.phase !== 'intro';
  const showText = st.partnerLine === 'repair' && st.partnerSpeaking ? act.repair
    : st.phase === 'done' ? [act.opener, act.answer, act.thanks].filter(Boolean).join(' ') : open ? act.answer : '';
  // ▶: the first line again while the question is open; the answer again in the act and its practice.
  const replay = st.phase === 'ask' ? (act.opener ? t.replayOpener : undefined) : st.phase === 'act' || (st.phase === 'check' && st.actPractice) ? t.replay : undefined;
  return <View testID="s2-scene" style={[s.scene, { height: h }]} onLayout={e => { setW(e.nativeEvent.layout.width); if (!keyboard) report?.(rid, e.nativeEvent.layout.height / Math.max(art, 0.01)); }}>
    <Image source={PLACE[act.place ?? 'course']} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition={{ left: '50%', top: '22%' }} accessible={false} />
    {w > 0 ? <Animated.View style={[StyleSheet.absoluteFill, { transformOrigin: [L.fig.cx, L.fig.top + L.fig.h * 0.3, 0] }, zoomStyle]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <StrangerPose art={who.art} text={line} playing={playing && speaking} height={L.fig.h} left={L.fig.cx} top={L.fig.top} listening={recording && st.phase === 'ask'} />
    </Animated.View> : null}
    {w > 0 && bubble ? <View style={[s.bubble, { left: L.bubble.left, top: L.bubble.top, width: L.bubble.width }]} accessibilityLabel={showText ? `${who.label}: ${showText}` : `${who.label} danışır`}>
      <Text style={s.bubbleName} numberOfLines={1}>{who.label}</Text>
      {showText ? <Text style={s.bubbleText}>{showText}</Text> : <View style={s.closed}><View style={[s.bar, { width: '80%' }]} /><View style={[s.bar, { width: '50%' }]} /></View>}
      {replay ? <View style={s.bubbleRow}>
        <SoundButton size={BUBBLE_PLAY} playing={playing && speaking} label={`${who.label} — dinlə`} onPress={replay} />
        <SpeedPill rate={rate} onRate={onRate} />
      </View> : null}
      <View style={[s.tail, L.right ? s.tailRight : s.tailLeft]} />
    </View> : null}
  </View>;
}

/** S2.qeyd: the line the heard letters are written on (in the card, above the footer, so the keyboard does not cover it).
 *  Open only once the answer could be heard (canAct); a line that does not match is practice (S2Act sendNote). */
export function S2NoteField({ t }: { t: S2Controller }) {
  const note = t.act.note;
  if (!note || t.task.screen !== 'S2.qeyd') return null;
  const st = t.st;
  if (!(st.phase === 'act' || st.phase === 'check' || st.phase === 'done')) return null;
  const locked = !canAct(st);
  return <Field value={t.aux.note} label={note.label} placeholder={`${note.label}: hərfləri yaz`} editable={!locked}
    state={st.phase !== 'act' && st.actOk ? 'correct' : undefined}
    onChange={v => t.setAux({ note: v })} onSend={t.sendNote} sendDisabled={locked || !t.aux.note.trim()} />;
}

const s = StyleSheet.create({
  scene: { alignSelf: 'stretch', borderRadius: 22, overflow: 'hidden', backgroundColor: d.purpleSoft },
  // The bubble as S2.hazirla's (and L1's scene bubbles); its tail towards the partner.
  bubble: { position: 'absolute', backgroundColor: d.surface, borderRadius: 24, paddingVertical: 8, paddingHorizontal: 10, gap: 4,
    shadowColor: d.shadow, shadowOpacity: .18, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 3 },
  tail: { position: 'absolute', top: 18, width: 0, height: 0, borderTopWidth: 7, borderBottomWidth: 7, borderTopColor: 'transparent', borderBottomColor: 'transparent' },
  tailRight: { right: -7, borderLeftWidth: 7, borderLeftColor: d.surface },
  tailLeft: { left: -7, borderRightWidth: 7, borderRightColor: d.surface },
  bubbleName: { fontSize: 14, lineHeight: 18, color: d.title, ...font.extrabold },
  bubbleText: { fontSize: 15, lineHeight: 20, color: d.ink, ...font.extrabold },
  bubbleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  closed: { gap: 5, paddingVertical: 3 },
  bar: { height: 8, borderRadius: 4, backgroundColor: d.border },
});
