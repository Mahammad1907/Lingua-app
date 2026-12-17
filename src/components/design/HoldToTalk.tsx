import { AudioModule, RecordingPresets, setAudioModeAsync, useAudioPlayer, useAudioRecorder, useAudioRecorderState } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import * as Speech from 'expo-speech';
import { useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AppState, Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../AppText';
import { useLessonSpeech } from '../../hooks/useLessonSpeech';
import { SPEECH_DEBUG } from '../../utils/speechEngine';
import { safelyReadRecorder, safelyStopRecorder } from '../../utils/recordedAudio';
import type { SpokenAnswer, UnverifiedRecording } from '../../utils/speechTurn';
import Icon from './Icons';
import VoiceOrb, { ORB, ORB_BOX } from './VoiceOrb';
import { DenseFit, SnugFit } from './parts';
const DENSE_ORB = 0.78;
/** Snug + compact (17 Dec 2026, 360×640): the orb a little smaller again (mic 76 pt); its box never gets lower than the
 *  mic itself + 8, so the button never overlaps the lines above and below it. */
const SNUG_ORB = 0.68;
/** How far the orb's ring space may lie under each side button: 230-pt box − 112-pt mic = 59 pt of rings each side. */
const SIDE_IN = 44;
import { d, font } from './theme';

/**
 * Press and hold to talk; releasing sends the answer once. A short tap starts, a second tap finishes.
 * With native speech recognition only a final transcript is delivered (never a partial).
 * Without it (e.g. Expo Go) a real recording is delivered as unverified — it is never graded.
 */
export default function HoldToTalk({ onFinal, onRecording, onBusyChange, disabled, suspended, sides, small, onMessage }: {
  onFinal: (answer: SpokenAnswer) => string | null;
  onRecording: (recording: UnverifiedRecording) => void;
  onBusyChange: (busy: boolean) => void;
  disabled?: boolean; suspended?: boolean;
  /** V2 speaking screens: the round “Yaz” and “Kömək” buttons on the microphone's left and right (v3/S1_plan). */
  sides?: [ReactNode, ReactNode];
  /** V2 S3 turn panel (v3/S3_plan “HoldToTalk variantları”): only the 60 pt mic — the same purple button, rings and
   *  hold / tap logic; its texts are the panel's own line, so status and messages go to `onMessage` instead. */
  small?: boolean; onMessage?: (text: string) => void;
}) {
  const speech = useLessonSpeech({ onFinal, onBusyChange, suspended, autoSubmit: true });
  const look = { sides, small, onMessage };
  return speech.available
    ? <NativeHold speech={speech} disabled={disabled} look={look} />
    : <RecorderHold onRecording={onRecording} onBusyChange={onBusyChange} disabled={disabled} suspended={suspended} look={look} />;
}
type Look = { sides?: [ReactNode, ReactNode]; small?: boolean; onMessage?: (text: string) => void };

type SpeechApi = ReturnType<typeof useLessonSpeech>;

/** The orb's own short sounds (25 Nov 2026, made for BilTalk): a soft rising chime when listening starts, a two-note one when the answer is sent. */
const START = require('../../../assets/sounds/orb-start.wav');
const SEND = require('../../../assets/sounds/orb-send.wav');
function useOrbSounds() {
  const start = useAudioPlayer(START), send = useAudioPlayer(SEND);
  const play = useCallback((p: typeof start) => { try { p.volume = .6; void p.seekTo(0).catch(() => {}); p.play(); } catch { /* a missing chime never blocks the answer */ } }, []);
  // Stable object: callbacks that depend on it must not change every render (the recorder cleanup keys on them).
  return useMemo(() => ({ start: () => play(start), send: () => play(send) }), [play, start, send]);
}
const wait = (ms: number) => new Promise(r => setTimeout(r, ms));

function NativeHold({ speech, disabled, look }: { speech: SpeechApi; disabled?: boolean; look: Look }) {
  const held = useRef(false);
  const sounds = useOrbSounds();
  const was = useRef(speech.phase);
  useEffect(() => {
    // The recogniser ends by itself on silence (continuous: false) and submits — the send chime marks it.
    if (was.current === 'listening' && speech.phase !== 'listening') sounds.send();
    was.current = speech.phase;
  }, [speech.phase, sounds]);
  const [network, setNetwork] = useState(false);
  const listening = speech.phase === 'listening';
  const pending = speech.phase === 'preparing' || speech.phase === 'processing';
  // Released before the microphone actually opened: stop as soon as it does.
  useEffect(() => { if (listening && !held.current) speech.stop(); }, [listening, speech]);
  const status = listening ? '' : speech.phase === 'processing' ? 'Yoxlanılır…' : speech.phase === 'preparing' ? 'Hazırlanır…' : '';
  return <View style={{ gap: 8, alignItems: 'center' }}>
    <MicView active={listening} level={listening ? speech.level : 0} disabled={disabled || speech.phase === 'processing'} status={status} message={pending ? '' : speech.message} look={look}
      onIn={() => {
        held.current = true;
        // A stale review/processing state (e.g. after backgrounding) must never leave the mic dead.
        if (speech.phase === 'review') speech.cancel();
        if (speech.phase === 'idle' || speech.phase === 'review') { sounds.start(); void wait(180).then(() => speech.start(network)); }
      }}
      onOut={() => { held.current = false; if (speech.phase === 'listening') speech.stop(); }} />
    {speech.needsNetwork && !network ? <Pressable accessibilityRole="button" onPress={() => setNetwork(true)} style={s.netBtn}>
      <Text style={s.netText}>İnternet ilə səs tanımaya icazə ver</Text>
    </Pressable> : null}
    {SPEECH_DEBUG && speech.trace.length ? <Text selectable style={s.debug}>{speech.trace.join('\n')}</Text> : null}
  </View>;
}

function RecorderHold({ onRecording, onBusyChange, disabled, suspended, look }: { onRecording: (r: UnverifiedRecording) => void; onBusyChange: (b: boolean) => void; disabled?: boolean; suspended?: boolean; look: Look }) {
  const recorder = useAudioRecorder({ ...RecordingPresets.HIGH_QUALITY, isMeteringEnabled: true });
  const live = useAudioRecorderState(recorder, 120);
  const sounds = useOrbSounds();
  // Auto send (25 Nov 2026): once speech was heard, ~1.3 s of quiet sends the answer — no need to hold or tap again.
  const heard = useRef(false), loudAt = useRef(0), openedAt = useRef(0);
  const [recording, setRecording] = useState(false), [busy, setBusy] = useState(false), [message, setMessage] = useState('');
  const held = useRef(false), serial = useRef(0), mounted = useRef(true);
  // Parent callbacks change every render; keep them in refs so recording is never torn down by a re-render.
  const deliver = useRef(onRecording), busyChange = useRef(onBusyChange);
  useEffect(() => { deliver.current = onRecording; busyChange.current = onBusyChange; }, [onRecording, onBusyChange]);
  useEffect(() => { busyChange.current(busy || recording); }, [busy, recording]);
  const stop = useCallback(async (send: boolean) => {
    if (!safelyReadRecorder(() => recorder.isRecording)) return;
    setBusy(true);
    try {
      const duration = recorder.currentTime; await recorder.stop(); await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
      if (!mounted.current) return;
      setRecording(false);
      if (send && recorder.uri && duration >= .4 && AppState.currentState === 'active') { sounds.send(); deliver.current({ uri: recorder.uri, duration, token: `hold:${++serial.current}` }); }
      else if (send) setMessage('Yazı çox qısa oldu. Mikrofonu basılı saxlayıb danış.');
    } catch { if (mounted.current) setMessage('Səs yazılmadı. Yenidən cəhd et.'); }
    finally { if (mounted.current) setBusy(false); }
  }, [recorder, sounds]);
  useEffect(() => {
    if (!recording || busy) return;
    const level = live.metering ?? -160, now = Date.now();
    if (level > -38) { heard.current = true; loudAt.current = now; }
    if (heard.current && now - loudAt.current > 1300) void stop(true);
    else if (!heard.current && now - openedAt.current > 7000) { void stop(false); setMessage('Səs eşidilmədi. Yenidən cəhd et.'); }
  }, [live.metering, live.durationMillis, recording, busy, stop]);
  const start = useCallback(async () => {
    if (busy || recording) return;
    setBusy(true); setMessage('');
    try {
      await Speech.stop();
      const permission = await AudioModule.requestRecordingPermissionsAsync();
      if (!permission.granted) { setMessage('Mikrofon icazəsi verilmədi. Telefon ayarlarında icazəni aç.'); return; }
      sounds.start(); await wait(220);   // the chime ends before the microphone opens, so it is not recorded
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true }); await recorder.prepareToRecordAsync();
      if (!held.current || !mounted.current) { await setAudioModeAsync({ allowsRecording: false }); return; }
      heard.current = false; loudAt.current = 0; openedAt.current = Date.now();
      recorder.record(); setRecording(true);
    } catch { setMessage('Mikrofon açıla bilmədi. Yenidən cəhd et.'); await setAudioModeAsync({ allowsRecording: false }).catch(() => {}); }
    finally { if (mounted.current) setBusy(false); }
  }, [busy, recording, recorder, sounds]);
  useEffect(() => { if (suspended) void stop(false); }, [suspended, stop]);
  useEffect(() => {
    mounted.current = true;
    const app = AppState.addEventListener('change', state => { if (state !== 'active') void stop(false); });
    return () => { mounted.current = false; app.remove(); safelyStopRecorder(recorder); void setAudioModeAsync({ allowsRecording: false }).catch(() => {}); busyChange.current(false); };
  }, [recorder, stop]);
  // Voice level for the orb: metering is dBFS (about -60 quiet … 0 loud).
  const meterLevel = recording ? Math.max(0, Math.min(1, ((live.metering ?? -160) + 55) / 40)) : 0;
  return <MicView active={recording} level={meterLevel} disabled={disabled} status={recording ? '' : busy ? 'Hazırlanır…' : ''} message={message} look={look}
    onIn={() => { held.current = true; void start(); }} onOut={() => { held.current = false; void stop(true); }} />;
}

function MicView({ active, level, disabled, status, message, onIn, onOut, look }: { active: boolean; level: number; disabled?: boolean; status: string; message?: string; onIn: () => void; onOut: () => void; look: Look }) {
  const { sides, small, onMessage } = look;
  // Two ways to talk: hold and release (sends on release), or a short tap to start and another tap to finish.
  const pressedAt = useRef(0), tapMode = useRef(false), ending = useRef(false), wasActive = useRef(false);
  const [, setTapping] = useState(false);
  useEffect(() => {
    // Recording ended on its own (silence, app in background, help opened): leave tap mode.
    if (wasActive.current && !active) { tapMode.current = false; ending.current = false; setTapping(false); }
    wasActive.current = active;
  }, [active]);
  const pressIn = () => {
    pressedAt.current = Date.now();
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    if (tapMode.current) { ending.current = true; return; }
    onIn();
  };
  const pressOut = () => {
    if (ending.current) { ending.current = false; tapMode.current = false; setTapping(false); onOut(); return; }
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    if (Date.now() - pressedAt.current < 350) { tapMode.current = true; setTapping(true); return; }
    onOut();
  };
  // While listening no words (user, 25 Nov 2026); the white mic icon stays on the purple button (owner, 16 Dec 2026,
  // QERARLAR “6 detal” 1). Texts keep their space (opacity) so nothing jumps.
  const sub = status || 'Buraxanda cavabın göndəriləcək.';
  const hide = active ? { opacity: 0 } : null;
  // Compact (30 Nov 2026): only when the screen does not fit — the orb is drawn smaller (its own graphic only,
  // never the card) and the second hint line goes away.
  const dense = useContext(DenseFit); const snug = useContext(SnugFit) && dense;
  const k = snug ? SNUG_ORB : DENSE_ORB;
  // The small mic's words live in its panel: the status (“Hazırlanır…”) or a message (no permission, too short).
  const told = small ? (active ? '' : status || message || '') : '';
  useEffect(() => { if (small) onMessage?.(told); }, [small, told, onMessage]);
  const label = active ? 'Dinləyirəm. Susanda cavabın göndəriləcək.' : 'Mikrofon. Basılı saxla və danış, və ya bir dəfə toxun və danış. Susanda cavabın göndəriləcək.';
  if (small) return <View style={s.small}>
    <View style={[s.smallOrb, { transform: [{ scale: SMALL / ORB }] }]}><VoiceOrb active={active} disabled={disabled} level={level} /></View>
    <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled, busy: active }} disabled={disabled} onPressIn={pressIn} onPressOut={pressOut} style={s.smallMic} hitSlop={4}>
      <Icon name="mic" size={26} color="#fff" stroke={2.2} />
    </Pressable>
  </View>;
  return <View style={s.wrap}>
    {/* With side buttons the three sit in one row; the orb's empty ring space overlaps them (SIDE_IN each side), so
        the row fits 320 pt. While recording the side buttons step back (no tap) — only the mic is live. */}
    <View style={sides ? s.sideRow : undefined}>
    {sides ? <View pointerEvents={active ? 'none' : 'auto'} style={[s.sideSlot, active && { opacity: .35 }]}>{sides[0]}</View> : null}
    <View style={[s.orbBox, sides && s.orbSided, dense && { transform: [{ scale: k }], marginVertical: snug ? Math.max(-45 - (ORB_BOX * (1 - k)) / 2, (ORB * k + 8 - ORB_BOX) / 2) : -45 - (ORB_BOX * (1 - k)) / 2 }]}>
      <VoiceOrb active={active} disabled={disabled} level={level} />
      <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled, busy: active }}
        disabled={disabled} onPressIn={pressIn} onPressOut={pressOut} style={s.mic}>
        <Icon name="mic" size={40} color="#fff" stroke={2.2} />
      </Pressable>
    </View>
    {sides ? <View pointerEvents={active ? 'none' : 'auto'} style={[s.sideSlot, active && { opacity: .35 }]}>{sides[1]}</View> : null}
    </View>
    <Text style={[s.title, hide]}>Basılı saxla və danış</Text>
    {dense && !status ? null : <Text accessibilityLiveRegion="polite" style={[s.sub, hide]}>{sub}</Text>}
    {message && !active ? <Text accessibilityLiveRegion="polite" style={s.message}>{message}</Text> : null}
  </View>;
}

/** S3's small mic (v3/S3.html .orbz.s: 60 pt). */
export const SMALL = 60;
const s = StyleSheet.create({
  small: { width: SMALL, height: SMALL },
  smallOrb: { position: 'absolute', left: (SMALL - ORB_BOX) / 2, top: (SMALL - ORB_BOX) / 2, width: ORB_BOX, height: ORB_BOX },
  smallMic: { width: SMALL, height: SMALL, borderRadius: SMALL / 2, alignItems: 'center', justifyContent: 'center' },
  wrap: { alignItems: 'center', gap: 2 },
  orbBox: { width: ORB_BOX, height: ORB_BOX, marginVertical: -45 },
  orbSided: { marginHorizontal: -SIDE_IN },
  sideRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  sideSlot: { width: 64, alignItems: 'center', zIndex: 1 },
  mic: { position: 'absolute', left: (ORB_BOX - ORB) / 2, top: (ORB_BOX - ORB) / 2, width: ORB, height: ORB, borderRadius: ORB / 2, alignItems: 'center', justifyContent: 'center' },
  title: { color: d.title, fontSize: 20, ...font.extrabold, marginTop: 4 },
  sub: { color: d.inkSoft, fontSize: 16, ...font.semibold, textAlign: 'center' },
  netBtn: { minHeight: 44, paddingHorizontal: 16, borderRadius: 999, borderWidth: 1, borderColor: d.purple, justifyContent: 'center' },
  netText: { color: d.purple, fontSize: 15, ...font.semibold },
  debug: { color: d.ink, fontSize: 10, lineHeight: 12, alignSelf: 'stretch', paddingHorizontal: 12 },
  message: { color: d.ink, fontSize: 15, ...font.semibold, lineHeight: 20, textAlign: 'center', paddingHorizontal: 12 },
});
