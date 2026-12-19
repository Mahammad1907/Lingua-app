// V2 S2 “Soruş və hazırla” (pilot u6d2_c07; plan docs/ekran-v2/vizual/v3/S2_plan.md; owner 18 Dec 2026,
// SAHIB_QERARLARI_18DEK.md §2, §4, §5, §11). The learner asks the named partner at the table, hears the hidden answer and
// prepares the drink by it. One task = ONE result: the first graded question (src/utils/screens/askAct.ts, the rules and
// their tests: scripts/check-screen-askact.cjs). Kept out of DesignLesson.tsx, as S3 (Codex: the screens' states must not
// all grow inside it); DesignLesson places the pieces: the scene (S2Stage), the typing field, the footer (S2Footer).
//  - The scene is an interactive life scene (§2: S1 is face to face, S3 a dialogue): the place, the partner behind the
//    table, the cup and the thing to add ON the table. A light zoom on the partner while they speak; the table and the
//    things on it stay in view (they are outside the zoom).
//  - A right question: the green confirmation in the place of the task's “ask” line (S2DoLine; owner 18 Dec 2026: never over
//    the scene) — no result panel splitting it. A wrong one: the wrong panel
//    (“Yenidən cəhd et” asks again as practice, “Davam et” lets the partner answer). A wrong act: the grey practice panel.
//  - The cup and the thing to add look the same whatever the answer: nothing on the table gives the answer away.
//  - Pictures (owner 18 Dec 2026: no code-drawn things on a lesson screen): the cups, the milk jug and the sugar bowl are
//    the approved illustrations (src/data/screens/askArt.ts, scripts/build-ask-art.py); the code only places and moves
//    them, casts their contact shadows and draws the effects — the milk stream and the ripple. The sugar cubes are the
//    owner's picture (sugar_cube); the code only drops them from the bowl into the tea, where they sink under the surface.
//    Milk lightens the coffee (the milk cup's own picture fades in); sugar never changes the tea's colour.
//    Bölmə 6's pictures are downloaded with the unit (RemoteImage, SAHIB_QERARLARI §7): one not on the phone yet (offline)
//    is simply not drawn, with its shadow and effects — the task is solved from its words and the partner's answer, and
//    a missing picture is never the learner's mistake.
//    Tessa's table pose is the owner's (askArt ASK_POSE.F, 18 Dec 2026) with its open-mouth and closed-eyes layers (her head
//    is not the talking face's): the mouth only while her own recording plays, the blinks, the same breathing. Until the
//    three are on the phone her talking portrait stands in at the table poses' scale, the table's edge over its cut (askStage).
//    One step (owner, 18 Dec 2026: on a slow first load she must not appear in two steps): while the three are still being
//    downloaded the table waits without her (the place, the table and its things — nothing blocks the learner), at most
//    POSE_WAIT_MS and never past her first line; she then appears once, the pose with both layers decoded (or, when they
//    did not come, the portrait) — and stays so for the task: the portrait is never swapped for the pose mid-task.
//  - Layout (askStage, owner 18 Dec 2026): the voice bubble has its own column left of the partner (never over a face,
//    hair or hands); the things are sized by the partner's hands and stand on the table; the scene grows into free height
//    (SCENE_SCREENS / SCENE_GROW).
import { type ReactNode, useContext, useEffect, useId, useMemo, useRef, useState } from 'react';
import { Image } from 'expo-image';
import { StyleSheet, View, type StyleProp, type TextStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import Svg, { Defs, Ellipse, RadialGradient, Stop } from 'react-native-svg';
import { Text } from '../../AppText';
import { withNames } from '../../../config/characters';
import type { AskActData, VoiceTask } from '../../../data/designLessonTypes';
import { ASK_ADD, ASK_CUBE, ASK_CUP, ASK_POSE, type ArtSrc, type PoseLayer } from '../../../data/screens/askArt';
import { PICTURE_FAILED, PICTURE_LOADING, remoteImageComing, useRemoteImage, useRemoteImagesComing, useRemoteImagesFailed } from '../../../utils/remoteImages';
import { RemoteImage } from '../RemoteImage';
import { TABLE_ART, TABLE_PLACE, TABLE_RATIO } from '../../../data/screens/tableArt';
import { TALKING_FACES } from '../../../data/talkingFaces';
import type { Graded } from '../../../utils/designLesson';
import { askActReducer, canAct, initAskAct, LINE_START_LIMIT, lineCutOff, resultToStore, type AskActAction, type AskActState, type AskResult, type LineWatch } from '../../../utils/screens/askAct';
import { askStage, EDGE, NEAR, THING_W, ZOOM, type AskStage } from '../../../utils/screens/askStage';
import { dropTake } from '../../../utils/screens/ownTake';
import type { SpokenAnswer, UnverifiedRecording } from '../../../utils/speechTurn';
import HoldToTalk from '../HoldToTalk';
import { ResultPanel } from '../LessonSheets';
import { ArtReport, useArtFit } from '../fit';
import { Capsule, MainButton, SpeedPill } from '../parts';
import { SoundButton } from '../TaskScreens';
import { FaceLayers, KEYBOARD_FACE_H, ListenLayers, SCENE_FACE_H, useFace } from '../TalkingFace';
import { HANDS_X, TableFront, tableUnder } from './TableScene';
import { PRACTICE_NOTE } from './practice';
import { S2PartnerStage } from './S2Ask';
import Icon from '../Icons';
import { d, font, scene, talk as tk } from '../theme';

type Partner = 'G' | 'B' | 'F';
/** S2.hazirla: a named partner (replyBy) at the table; Faza 2 S2.sec / S2.qeyd: a pictured partner without a character
 *  (act.partner) standing in a place (S2Ask.tsx). */
type ActTask = VoiceTask & { act: AskActData; replyBy?: Partner };
const ROLE = { G: 'girl', B: 'boy', F: 'friend' } as const;
/** The act's two choices: give the drink as it is, or with the thing added. */
const PLAIN = 'plain', ADDED = 'added';
/** The first line of the task text stays readable before the mic opens. */
const START_DELAY = 400;
/** The bubble's ▶ (the same SoundButton size as L1's scene bubbles). Where things stand: askStage (utils/screens). */
const BUBBLE_PLAY = 36;
/** The no-picture note's height (one line: 17 + 2 × 4). */
const NO_PIC_H = 25;
/** How long the table waits without the partner for a downloaded pose that is on its way (ms) before the portrait stands in
 *  (it never waits past the partner's first line); a pose on the phone whose pictures did not report drawn by
 *  POSE_DRAW_MS is shown all the same (a decoder that never reports must not hide her). */
const POSE_WAIT_MS = 6000, POSE_DRAW_MS = 1500;
/** Pouring: the jug's and the bowl's tilt (degrees, towards the cup); the sugar cubes that go in, their width (of the cup's:
 *  a real cube is ~1.6 cm on a ~9 cm cup) and how far one sinks before it is gone (of its own height). */
const TILT = { milk: -38, sugar: -22 } as const, CUBES = 2, CUBE_OF_CUP = 0.17, SINK = 1.1;

export const isActTask = (t: unknown): t is ActTask => {
  const v = t as VoiceTask | null;
  if (v && v.type === 'voice' && (v.screen === 'S2.sec' || v.screen === 'S2.qeyd')) return Boolean(v.act?.partner && (v.screen === 'S2.sec' ? v.act.pick : v.act.note));
  return Boolean(v && v.type === 'voice' && v.screen === 'S2.hazirla' && v.act?.tray && (v.replyBy === 'G' || v.replyBy === 'B' || v.replyBy === 'F'));
};
/** S2.qeyd's two act choices: the note matches the letters heard, or it does not. */
const NOTE_OK = 'note', NOTE_OTHER = 'other';
/** Letters only, one case: what a note is compared by (“t-b-i lisi” = “TBILISI”). */
export const noteLetters = (v: string) => v.toUpperCase().replace(/[^\p{L}]/gu, '');
/** The reducer's act choices for the task's mode. */
const specOf = (task: ActTask) => task.screen === 'S2.sec' && task.act.pick ? { taskId: task.id, choices: task.act.pick.options, rightChoice: task.act.pick.right }
  : task.screen === 'S2.qeyd' ? { taskId: task.id, choices: [NOTE_OK, NOTE_OTHER], rightChoice: NOTE_OK }
  : { taskId: task.id, choices: [PLAIN, ADDED], rightChoice: task.act.tray?.right === 'added' ? ADDED : PLAIN };
/** What the practice panel asks to do again, and the line when the answer was not heard, per mode. */
const DO_AGAIN = { 'S2.sec': 'kartı ver', 'S2.qeyd': 'yaz', 'S2.hazirla': 'hazırla' } as const;
const NOT_HEARD = { 'S2.sec': 'Cavabı eşitmədən kartı vermə.', 'S2.qeyd': 'Cavabı eşitmədən yazma.', 'S2.hazirla': 'Cavabı eşitmədən hazırlama.' } as const;
const modeOf = (t: { task: ActTask }) => (t.task.screen === 'S2.sec' || t.task.screen === 'S2.qeyd' ? t.task.screen : 'S2.hazirla');

type Aux = {
  typing: boolean; text: string;
  /** A short message on the panel's line (not recognised, mic messages). */
  msg: string;
  /** The learner's last question (shown in the green strip and, struck through, on the wrong panel). */
  said: string;
  /** The verdict of the first graded question (the wrong panel's explanation, the stored error kind). */
  graded: Graded | null;
  /** The thing was added to the cup (the act's choice is made by giving the cup). */
  poured: boolean;
  /** The learner's last recording (“Özünü dinlə”). */
  take: string;
  /** Faza 2: the partner's first line (act.opener) is being said — the question waits for its end. */
  opening: boolean;
  /** S2.qeyd: what the learner has written on the line. */
  note: string;
};
const freshAux = (): Aux => ({ typing: false, text: '', msg: '', said: '', graded: null, poured: false, take: '', opening: false, note: '' });
type Box = { key: string; st: AskActState; aux: Aux };
type WithoutSeq<T> = T extends unknown ? Omit<T, 'seq'> : never;
type Act = WithoutSeq<AskActAction>;

export function useS2Act(o: {
  task: unknown; cardKey: string; audit: boolean;
  /** The lesson's sound is playing (any sound): a partner line that stops without its end is noticed by it. */
  playing: boolean;
  /** A partner line in their own voice (`onEnd`: heard to the end, or not — stopped or failed). */
  sayLine: (text: string, rate: number, onEnd?: (heard: boolean) => void) => void;
  stopAudio: () => void;
  /** An example, by the narrator. */
  sayNarrator: (text: string) => void;
  grade: (t: VoiceTask, value: string, spoken: boolean) => Graded;
  /** The question's one result (once per card): DesignLesson stores it. */
  onStore: (r: AskResult, graded: Graded | undefined) => void;
  unknownText: string;
}) {
  const task = isActTask(o.task) ? o.task : null;
  const key = task ? `${o.cardKey}|${task.id}` : '';
  const initial = useMemo(() => (task ? initAskAct(specOf(task)) : null), [key]); // eslint-disable-line react-hooks/exhaustive-deps
  const [box, setBox] = useState<Box | null>(null);
  const cur: Box | null = box && box.key === key ? box : initial ? { key, st: initial, aux: freshAux() } : null;
  const st = cur?.st ?? null, aux = cur?.aux ?? freshAux();

  /** Every change goes through the reducer, each action with the state's own seq at the time it runs. */
  /** `patch` gets the state before the actions too (an action the reducer rejected leaves it the same object). */
  const apply = (acts: Act[], patch?: (a: Aux, s: AskActState, before: AskActState) => Partial<Aux>) => setBox(b => {
    const c = b && b.key === key ? b : initial ? { key, st: initial, aux: freshAux() } : null;
    if (!c) return b;
    let s = c.st; for (const a of acts) s = askActReducer(s, { ...a, seq: s.seq } as AskActAction);
    return { key, st: s, aux: { ...c.aux, ...(patch ? patch(c.aux, s, c.st) : {}) } };
  });
  const setAux = (patch: Partial<Aux>) => apply([], () => patch);

  // intro → ask at once (the partner speaks only after the question).
  // Faza 2 (S2.sec / S2.qeyd): a partner with a first line (act.opener) says it, then the question opens — at its end,
  // heard or not (stopped, failed, never started): the card never waits on a sound.
  const opened = useRef({ key: '', saw: false, done: false, started: false });
  const openNow = () => { if (opened.current.key !== key || opened.current.done) return; opened.current.done = true; apply([{ type: 'start' }], () => ({ opening: false })); };
  useEffect(() => {
    if (!task) return;
    const opener = task.act.opener;
    if (!opener || o.audit) {
      const id = setTimeout(() => apply([{ type: 'start' }]), o.audit ? 0 : START_DELAY);
      return () => clearTimeout(id);
    }
    opened.current = { key, saw: false, done: false, started: false };
    setAux({ opening: true });
    // Only the opener's own sound counts: the previous card's sound still playing when this card opens (and stopped by
    // sayLine) never opens the question early (Opus review, 19 Dec 2026).
    const id = setTimeout(() => { opened.current.started = true; opened.current.saw = false; o.sayLine(opener, 0.85, () => openNow()); }, START_DELAY);
    // The opener never seen playing (it never started): the question opens; while some sound still plays it looks again a
    // moment later, so it never opens over a line and never waits for good (Opus review, 19 Dec 2026).
    let guard: ReturnType<typeof setTimeout>;
    const check = () => { if (opened.current.saw || opened.current.done) return; if (playingNow.current) { guard = setTimeout(check, 500); return; } openNow(); };
    guard = setTimeout(check, START_DELAY + LINE_START_LIMIT);
    return () => { clearTimeout(id); clearTimeout(guard); opened.current.done = true; };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!aux.opening || opened.current.key !== key) return;
    if (!opened.current.started) return;
    if (o.playing) { opened.current.saw = true; return; }
    if (opened.current.saw) openNow(); // cut off (another sound, leaving): the question opens
  }, [o.playing, aux.opening]); // eslint-disable-line react-hooks/exhaustive-deps

  // The take is deleted with the card.
  const take = useRef('');
  useEffect(() => () => { dropTake(take.current); take.current = ''; }, [key]);

  // ---- the partner's lines: one starts when they begin to speak or their line changes; its end (heard or not) goes
  // back to the reducer. A newer line makes the older one's end stale (`line` token), never the state's seq.
  const line = useRef(0);
  /** The line playing now: speak() reports no end for a line that was stopped (leaving, blur, stopAudio) or replaced by
   *  another sound, so the screen watches `playing` itself (lineCutOff) and ends such a line as failed. */
  const watch = useRef<LineWatch | null>(null);
  const playingNow = useRef(o.playing); playingNow.current = o.playing;
  const cutOff = () => {
    const w = watch.current;
    if (!w || w.token !== line.current || !lineCutOff(w, playingNow.current, Date.now())) return;
    w.ended = true;
    apply([{ type: 'partnerFail' }]);
  };
  const prev = useRef<{ key: string; speaking: boolean; line: AskActState['partnerLine'] }>({ key: '', speaking: false, line: null });
  useEffect(() => {
    if (!task || !st) return;
    const p = prev.current;
    prev.current = { key, speaking: st.partnerSpeaking, line: st.partnerLine };
    if (!st.partnerSpeaking || !st.partnerLine) return;
    if (p.key === key && p.speaking && p.line === st.partnerLine) return;
    const text = st.partnerLine === 'answer' ? task.act.answer : st.partnerLine === 'repair' ? task.act.repair : task.act.thanks;
    const my = ++line.current;
    if (o.audit || !text) { watch.current = null; apply([{ type: 'partnerEnd' }]); return; } // screen check: silent, the scene moves on at once
    const w: LineWatch = { token: my, at: Date.now(), sawPlaying: false, ended: false };
    watch.current = w;
    o.sayLine(text, 0.85, heard => { if (my !== line.current || w.ended) return; w.ended = true; apply([{ type: heard ? 'partnerEnd' : 'partnerFail' }]); });
  }, [key, st?.seq]); // eslint-disable-line react-hooks/exhaustive-deps
  // The sound of the line seen playing, then not playing without its end → cut off (stopped or replaced).
  useEffect(() => {
    const w = watch.current;
    if (!w || w.ended || !st?.partnerSpeaking) return;
    if (o.playing) { w.sawPlaying = true; return; }
    cutOff();
  }, [o.playing, st?.seq]); // eslint-disable-line react-hooks/exhaustive-deps
  // A line that never started (stopped before its sound began) is over after LINE_START_LIMIT.
  useEffect(() => {
    if (!st?.partnerSpeaking || !watch.current) return;
    const id = setTimeout(cutOff, LINE_START_LIMIT + 50);
    return () => clearTimeout(id);
  }, [key, st?.partnerSpeaking, st?.partnerLine]); // eslint-disable-line react-hooks/exhaustive-deps
  // Leaving the card: no late end of its line.
  useEffect(() => () => { line.current++; watch.current = null; }, [key]);

  // The one result, once (shouldStore's transition: stored false → true).
  const storedFor = useRef('');
  useEffect(() => {
    if (!st) return;
    const r = resultToStore(storedFor.current, key, st);
    if (!r) return;
    storedFor.current = key;
    o.onStore(r, aux.graded ?? undefined);
  }, [st?.stored]); // eslint-disable-line react-hooks/exhaustive-deps

  /** One question, spoken (recognised) or written. Not recognised → never graded (“Sorry?” and a message). */
  const ask = (value: string, spoken: boolean) => {
    if (!task || !st) return;
    const g = o.grade(task, value, spoken);
    if (g.status === 'empty') return;
    const status = g.status === 'correct' || g.status === 'partial' || g.status === 'wrong' ? g.status : 'unknown';
    apply([{ type: 'ask', status, written: !spoken }], (a, s, before) => s === before ? {} : ({
      said: value.trim(), typing: !spoken && s.phase === 'ask' && a.typing, text: s.phase === 'ask' ? a.text : '',
      msg: status === 'unknown' ? o.unknownText : '',
      // The first graded verdict is kept with the result (its explanation, its error kind).
      graded: a.graded ?? (status === 'unknown' ? null : g),
    }));
  };
  const onFinal = (a: SpokenAnswer): string | null => { ask(a.text, true); return null; };
  const onRecording = (r: UnverifiedRecording) => {
    if (!st || st.phase !== 'ask') { dropTake(r.uri); return; }
    if (take.current && take.current !== r.uri) dropTake(take.current);
    take.current = r.uri;
    // Recorded, but this device cannot check it: never a mistake, never right.
    apply([{ type: 'ask', status: 'unknown', written: false }], (_a, s, before) => s === before ? { take: r.uri } : ({ take: r.uri, msg: 'Səsin bu cihazda yoxlanmadı. Yenidən soruş və ya yaz.' }));
  };
  /** The mic's own messages (no permission, too short, not heard): a technical notice, never a wrong question. */
  const onMicMessage = (text: string) => {
    if (!text || text === 'Hazırlanır…') { if (aux.msg !== text) setAux({ msg: text }); return; }
    // Already shown: nothing. The mic panel hands its message over in an effect that runs again on every render (this
    // function is new each time), and `tech` always makes a new state — without this the two looped (React #185).
    if (aux.msg === text) return;
    apply([{ type: 'tech' }], () => ({ msg: text }));
  };
  const give = () => { o.stopAudio(); apply([{ type: 'act', choice: aux.poured ? ADDED : PLAIN }]); };
  /** S2.sec: the card given (one of act.pick.options). */
  const choose = (option: string) => { o.stopAudio(); apply([{ type: 'act', choice: option }]); };
  /** S2.qeyd: the line written — right when its letters are the answer's (practice otherwise, as a wrong act). */
  const sendNote = () => {
    if (!task?.act.note || !noteLetters(aux.note)) return;
    o.stopAudio();
    apply([{ type: 'act', choice: noteLetters(aux.note) === noteLetters(task.act.note.answer) ? NOTE_OK : NOTE_OTHER }]);
  };

  return task && st ? {
    task, st, aux, act: task.act, cardKey: key,
    /** The partner's name in a case, for the buttons and lines (“Tessaya”). */
    name: (kind: 'nom' | 'dat' = 'nom') => (task.replyBy ? withNames(kind === 'dat' ? `{${task.replyBy}:dat}` : `{${task.replyBy}}`) : task.act.partner?.label ?? ''),
    ask, onFinal, onRecording, onMicMessage, setAux, give, choose, sendNote,
    /** Faza 2: the partner's first line again (▶ on the bubble while the question is open). */
    replayOpener: () => { if (task.act.opener && st.phase === 'ask' && !st.partnerSpeaking) o.sayLine(task.act.opener, 0.85); },
    send: () => ask(aux.text, false),
    write: () => setAux({ typing: true, text: '', msg: '' }),
    speak: () => setAux({ typing: false, text: '', msg: '' }),
    cantSpeak: () => { o.stopAudio(); apply([{ type: 'cantSpeak' }], () => ({ typing: true, text: '', msg: '' })); },
    /** Kömək: first the hint (never the English question), then the example question (Nümunə, by the narrator). */
    help: () => {
      if (!st.helped) { apply([{ type: 'help' }]); return; }
      apply([{ type: 'sample' }]); o.sayNarrator(task.rule.answers[0]);
    },
    /** The highest Kömək step opened (for the task record's `help`): 0 none, 1 the hint, 4 the example. */
    helpLevel: st.sampled ? 4 : st.helped ? 1 : 0,
    selfListen: () => apply([{ type: 'selfListen' }]),
    retryAsk: () => apply([{ type: 'retryAsk' }], () => ({ msg: '' })),
    continueOn: () => apply([{ type: 'continue' }], () => ({ typing: false, text: '', msg: '' })),
    pour: () => { if (canAct(st) && !aux.poured) setAux({ poured: true }); },
    freshCup: () => setAux({ poured: false }),
    retryAct: () => apply([{ type: 'retryAct' }], () => ({ poured: false })),
    replay: () => apply([{ type: 'replay' }]),
    showAnswer: () => apply([{ type: 'showAnswer' }]),
  } : null;
}
export type S2Controller = NonNullable<ReturnType<typeof useS2Act>>;

/** A result panel is up (the footer becomes the sheet): the wrong question, the wrong act's practice. */
export const s2Sheet = (t: S2Controller) => (t.st.phase === 'ask' && t.st.wrongPanel) || (t.st.phase === 'check' && t.st.actPractice);

// ───────────── the scene ─────────────

/** A picture of askArt: inside the app (a number) or downloaded with the unit (a remote id; nothing until it is here). */
const remoteOf = (src: ArtSrc | undefined) => (src && typeof src === 'object' && 'remote' in src ? src.remote : '');
function Art({ src }: { src: ArtSrc }) {
  const id = remoteOf(src);
  return id ? <RemoteImage id={id} style={StyleSheet.absoluteFill} contentFit="contain" />
    : <Image source={src as number} style={StyleSheet.absoluteFill} contentFit="contain" accessible={false} />;
}
/** The picture can be drawn now (a remote one only once it is on the phone). */
const useHas = (src: ArtSrc | undefined) => { const id = remoteOf(src); const uri = useRemoteImage(id); return src !== undefined && (!id || Boolean(uri)); };

/** The soft contact shadow under a thing standing on the table (the same as L1's: scene.contact, −15 % at the sides). */
function Contact({ w }: { w: number }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  return <View style={[s.contact, { bottom: -w * 0.115, height: w * 0.27 }]}><Svg width="100%" height="100%"><Defs><RadialGradient id={`c${id}`} cx="50%" cy="50%" rx="50%" ry="50%">
    <Stop offset="0" stopColor={scene.contact} stopOpacity={0.45} /><Stop offset="1" stopColor={scene.contact} stopOpacity={0} /></RadialGradient></Defs>
    <Ellipse cx="50%" cy="50%" rx="50%" ry="50%" fill={`url(#c${id})`} /></Svg></View>;
}

/** A sugar cube (the owner's picture) falling from the bowl into the tea (`i`: the first or the second), turning a little;
 *  under the surface line it sinks out of sight (the clip round the cubes ends there), then it is gone. */
function Cube({ i, drop, from, to, w, h }: { i: number; drop: { value: number }; from: { x: number; y: number }; to: { x: number; y: number }; w: number; h: number }) {
  const dx = (i - (CUBES - 1) / 2) * w * 0.7;
  const style = useAnimatedStyle(() => {
    const p = Math.min(1, Math.max(0, drop.value * 1.45 - i * 0.45));
    // p² (falling) to the surface at 0.8, then sinking SINK of its height by 1.
    const y = p < 0.8 ? from.y + (to.y - from.y) * (p / 0.8) * (p / 0.8) - h : to.y - h + SINK * h * (p - 0.8) / 0.2;
    return { opacity: p > 0 && p < 1 ? 1 : 0, transform: [{ translateX: from.x + dx * (1 - p * 0.5) - w / 2 }, { translateY: y }, { rotate: `${(i ? -1 : 1) * (8 + p * 24)}deg` }] };
  });
  return <Animated.View style={[{ position: 'absolute', left: 0, top: 0, width: w, height: h }, style]}><Art src={ASK_CUBE.src} /></Animated.View>;
}

/** The partner's own table pose: İlora / Lamir (in the app; their head is the talking face's, so its layers fit), Tessa's
 *  the owner's (downloaded with the unit) with its own two layers. */
const poseOf = (who: Partner): ArtSrc | undefined => (who === 'G' ? TABLE_ART.ilora.src : who === 'B' ? TABLE_ART.lamir.src : ASK_POSE.F?.src);
const layersOf = (who: Partner) => (who === 'F' ? ASK_POSE.F : undefined);

/** A layer of a downloaded pose: always mounted (opacity 0 when off), so it never waits to load and never moves the face. */
function PoseLayerImage({ l, on, w, h, onLoad }: { l: PoseLayer; on: boolean; w: number; h: number; onLoad: () => void }) {
  return <RemoteImage id={remoteOf(l.src)} contentFit="fill" onLoad={onLoad} style={{ position: 'absolute', left: l.x * w, top: l.y * h, width: l.w * w, height: l.h * h, opacity: on ? 1 : 0 }} />;
}

/** The partner behind the table, in the box askStage gives: the table pose, or (no pose yet, or a downloaded one not on
 *  the phone) the talking portrait at the same scale — the raised table edge hides its cut. A pose with its own layers
 *  (Tessa): the open mouth while her own recording's timeline is not closed, the closed eyes while she blinks — two
 *  separate layers inside the same breathing picture (as TalkingFace's PoseLayers); no smile layer, so no smile. */
function PartnerFigure({ who, pose, ready, box, text, playing, smile, listening }: { who: Partner; pose: ArtSrc | undefined; ready: boolean; box: AskStage['fig']; text: string; playing: boolean; smile: boolean; listening: boolean }) {
  const own = pose ? layersOf(who) : undefined;
  const { mouth, closed, breathe, listen } = useFace(ROLE[who], text, playing, own ? false : smile, box.h, 0, listening);
  // İlora's and Lamir's table pose (in the app) has the listening face (TABLE_ART); Tessa's downloaded pose has its own (below).
  const listenPose = pose && !remoteOf(pose) ? (who === 'G' ? TABLE_ART.ilora : who === 'B' ? TABLE_ART.lamir : undefined) : undefined;
  // A downloaded pose is shown only when it is on the phone AND its picture and both layers are drawn: one step, never
  // the body first and the face's layers after it.
  const remote = Boolean(pose && remoteOf(pose));
  const [drawn, setDrawn] = useState(0); // bits: 1 the pose, 2 the mouth, 4 the eyes, 8 the listening face, 16 its eyes
  const [late, setLate] = useState(false);
  const all = own ? 7 | (own.listen ? 8 : 0) | (own.listenEyes ? 16 : 0) : 1;
  useEffect(() => {
    if (!remote || !ready) return;
    const t = setTimeout(() => setLate(true), POSE_DRAW_MS);
    return () => clearTimeout(t);
  }, [remote, ready]);
  // Once her own line has played she stays (a short line ending before the decoder reports must not hide her again).
  useEffect(() => { if (playing && ready) setLate(true); }, [playing, ready]);
  const seen = (bit: number) => () => setDrawn(v => v | bit);
  // Her own line playing: she is shown at once (never an invisible speaker while a decoder is slow to report).
  const shown = !remote || (ready && ((drawn & all) === all || late || playing));
  return <Animated.View style={[{ position: 'absolute', width: box.w, height: box.h, top: box.top, left: box.left, opacity: shown ? 1 : 0 }, breathe]}>
    {pose && remote ? (ready ? <RemoteImage id={remoteOf(pose)} style={StyleSheet.absoluteFill} contentFit="fill" onLoad={seen(1)} /> : null)
      : <Image source={(pose as number | undefined) ?? TALKING_FACES[who].base} style={StyleSheet.absoluteFill} contentFit="fill" accessible={false} />}
    <ListenLayers pose={listenPose} on={listen} closed={closed} w={box.w} h={box.h} />
    {/* Tessa's listening face (downloaded): the same rules as ListenLayers — off at once on her own line or smile (useFace),
        its eyes give way to the closed eyes while she blinks. */}
    {own && ready && own.listen ? <PoseLayerImage l={own.listen} on={listen} w={box.w} h={box.h} onLoad={seen(8)} /> : null}
    {own && ready && own.listenEyes ? <PoseLayerImage l={own.listenEyes} on={listen && !closed} w={box.w} h={box.h} onLoad={seen(16)} /> : null}
    {own ? (ready ? <><PoseLayerImage l={own.talk} on={Boolean(mouth)} w={box.w} h={box.h} onLoad={seen(2)} /><PoseLayerImage l={own.blink} on={closed} w={box.w} h={box.h} onLoad={seen(4)} /></> : null)
      : <FaceLayers face={TALKING_FACES[who]} mouth={mouth} closed={closed} sz={box.w} />}
  </Animated.View>;
}

/** The green confirmation after a right question (owner, 18 Dec 2026: not over the scene — in the place of the task's
 *  “ask” line, which is done). The line keeps its room (invisible), so nothing on the screen moves; the confirmation
 *  has the line's own line height. Before the question, or after a wrong one, the line itself. */
export function S2DoLine({ t, text, style }: { t: S2Controller | null; text: string; style: StyleProp<TextStyle> }) {
  const [stripH, setStripH] = useState(0);
  const st = t?.st;
  const on = Boolean(t && st && st.askOk && st.phase !== 'ask' && st.askResult);
  if (!t || !st || !on) return <Text style={style}>{text}</Text>;
  const practice = Boolean(st.askResult && !st.askResult.correct);
  const label = practice ? 'Bu dəfə düzdür · məşq' : st.askResult?.partial ? 'Fikrin aydındır' : st.askResult?.assisted ? 'Düzgündür · Köməklə' : 'Düzgündür';
  // A 2-line confirmation over a 1-line ask line never covers the text above: the room grows to the strip's height.
  return <View style={{ minHeight: stripH }}>
    <Text style={[style, { opacity: 0 }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">{text}</Text>
    <View style={[s.strip, practice && s.stripPractice]} onLayout={e => { const h = Math.ceil(e.nativeEvent.layout.height); if (h !== stripH) setStripH(h); }} accessibilityLiveRegion="polite" accessible
      accessibilityLabel={practice ? `Bu dəfə düzdür. ${PRACTICE_NOTE}` : `${label}${t.aux.said ? `: ${t.aux.said}` : ''}`}>
      <Icon name="check" size={14} color={practice ? d.inkSoft : d.surface} stroke={3} />
      <Text style={[s.stripText, practice && s.stripTextPractice]} numberOfLines={2}>{label}{t.aux.said ? `: ${t.aux.said}` : ''}</Text>
    </View>
  </View>;
}

/** The scene: the place, the partner (zoomed a little while they speak), the table with the cup and the thing to add,
 *  the partner's bubble in its own column (words closed until the end, or opened when their audio failed). */
type StageProps = { t: S2Controller; playing: boolean; /** the learner is recording the question */ recording: boolean; rate: number; onRate: () => void; keyboard: boolean };
export function S2Stage(p: StageProps) {
  // Faza 2: S2.sec / S2.qeyd stand the partner in a place of their own (S2Ask.tsx) — another place, camera and arrangement.
  return p.t.task.screen === 'S2.hazirla' ? <S2TableStage {...p} /> : <S2PartnerStage {...p} />;
}
function S2TableStage({ t, playing, recording, rate, onRate, keyboard }: StageProps) {
  const { st, aux, task } = t;
  const act = { ...t.act, tray: t.act.tray! }; // S2.hazirla always has its tray (isActTask)
  const art = useArtFit();
  const report = useContext(ArtReport); const rid = useId();
  useEffect(() => () => report?.(rid, 0), [report, rid]);
  useEffect(() => { if (keyboard) report?.(rid, 0); }, [keyboard, report, rid]);
  const [w, setW] = useState(0);
  const h = keyboard ? KEYBOARD_FACE_H : Math.round(SCENE_FACE_H * art);
  const own = poseOf(task.replyBy!), layers = layersOf(task.replyBy!);
  const speaking = st.partnerSpeaking;
  // A downloaded pose and its mouth / eye layers: all three on the phone, or the table waits without her while any of them
  // is still coming (at most POSE_WAIT_MS, never past her first line); then, if they did not all come, the talking portrait
  // stands in — for the rest of the task (no swap to the pose mid-task: one step).
  // Her listening face (`listen`, `listenEyes`) belongs to the same set: all of it or none of it (no face that changes later).
  const hasTalk = useHas(layers?.talk.src), hasBlink = useHas(layers?.blink.src);
  const hasListen = useHas(layers?.listen?.src), hasListenEyes = useHas(layers?.listenEyes?.src);
  const ready = useHas(own) && (!layers || (hasTalk && hasBlink && (!layers.listen || hasListen) && (!layers.listenEyes || hasListenEyes)));
  const poseSet = [remoteOf(own), remoteOf(layers?.talk.src), remoteOf(layers?.blink.src), remoteOf(layers?.listen?.src), remoteOf(layers?.listenEyes?.src)].filter(Boolean).join(' ');
  const coming = useRemoteImagesComing(poseSet);
  const [waited, setWaited] = useState(false);
  useEffect(() => { const id = setTimeout(() => setWaited(true), POSE_WAIT_MS); return () => clearTimeout(id); }, []);
  const [standIn, setStandIn] = useState(false);
  const due = waited || speaking || (st.phase !== 'intro' && st.phase !== 'ask');
  useEffect(() => {
    if (ready || standIn || (!due && coming)) return;
    // Looked at again a moment later: a download that useHas's own effect has just started counts as coming.
    const t = setTimeout(() => { if (due || !poseSet.split(' ').some(remoteImageComing)) setStandIn(true); }, 0);
    return () => clearTimeout(t);
  }, [ready, standIn, due, coming, poseSet]);
  const pose = standIn ? undefined : own; // laid out for her pose while it is on its way (nothing on the table moves when she comes)
  // Tessa's pose is cut at her fingertips (its own ratio); İlora's and Lamir's have the table poses' canvas.
  const L = askStage(Math.max(w, 1), h, pose && layers ? layers.ratio : TABLE_RATIO, Boolean(pose));
  const still = useReducedMotion();
  const lineText = st.partnerLine === 'repair' ? act.repair : st.partnerLine === 'thanks' ? act.thanks : act.answer;

  // Zoom on the partner while they speak, round their face (the table and its things are outside the zoom).
  const zoom = useSharedValue(1);
  useEffect(() => { zoom.value = still ? 1 : withTiming(speaking ? ZOOM : 1, { duration: 450, easing: Easing.inOut(Easing.quad) }); }, [speaking, still, zoom]);
  const zoomStyle = useAnimatedStyle(() => ({ transform: [{ scale: zoom.value }] }));

  // The thing poured in: the jug (the bowl) rises over the cup and tilts, then goes back. Milk: a stream from the spout
  // and the milk cup's picture fades in (the coffee gets lighter). Sugar: two cubes fall in, sink under the surface and a
  // ripple spreads on the tea — its colour stays the same.
  const mix = useSharedValue(0), tilt = useSharedValue(0), drop = useSharedValue(0), ripple = useSharedValue(0);
  const milk = act.tray.add === 'milk';
  useEffect(() => {
    if (!aux.poured) { mix.value = 0; tilt.value = 0; drop.value = 0; ripple.value = 0; return; }
    if (still) { mix.value = 1; return; }
    tilt.value = withSequence(withTiming(1, { duration: 350 }), withDelay(milk ? 600 : 500, withTiming(0, { duration: 350 })));
    if (milk) mix.value = withDelay(300, withTiming(1, { duration: 700 }));
    else {
      drop.value = withDelay(330, withTiming(1, { duration: 800, easing: Easing.linear })); // the fall's own curve is in Cube
      ripple.value = withDelay(330 + 440, withTiming(1, { duration: 900, easing: Easing.out(Easing.quad) })); // the first cube in
    }
  }, [aux.poured, still, milk, mix, tilt, drop, ripple]);
  // Given: the cup slides back to the partner's edge of the table (the act's choice), and comes back for another try.
  const given = st.choice !== null && (st.phase === 'check' || st.phase === 'done');
  const slide = useSharedValue(0);
  useEffect(() => { slide.value = still ? (given ? 1 : 0) : given ? withSpring(1, { damping: 14, stiffness: 120 }) : withTiming(0, { duration: 300 }); }, [given, still, slide]);

  // The things at the table's front, in front of the partner, sized by the partner's hands (askStage THING_W).
  const cupArt = ASK_CUP[act.tray.drink], addArt = ASK_ADD[act.tray.add];
  const hasCup = useHas(cupArt.src), hasMixed = useHas(cupArt.mixed);
  // Milk shows only with the milky cup picture too (else the colour change could not be seen).
  const hasAdd = useHas(addArt.src) && (!cupArt.mixed || hasMixed);
  const cw = Math.round(THING_W[act.tray.drink] * L.things.unit * NEAR), ch = Math.round(cw / cupArt.ratio);
  const aw = Math.round(THING_W[act.tray.add] * L.things.unit * NEAR), ah = Math.round(aw / addArt.ratio);
  const gap = Math.round(cw * 0.3), group = cw + gap + aw;
  const cupL = Math.round(Math.max(EDGE, Math.min(w - EDGE - group, L.things.cx - group / 2)));
  const cupT = L.things.base - ch, addL = cupL + cw + gap, addT = L.things.base - ah;
  const surf = { x: cupL + cupArt.surface.x * cw, y: cupT + cupArt.surface.y * ch, rx: cupArt.surface.rx * cw, ry: cupArt.surface.ry * ch };
  // Where the spout (the bowl's opening) must be when tilted: over the drink, a little above the rim; the move that puts
  // it there (the tilt turns the picture round its middle).
  const pour = { x: surf.x + surf.rx * (milk ? -0.1 : 0.1), y: cupT - ch * (milk ? 0.12 : 0.3) };
  const a = (TILT[act.tray.add] * Math.PI) / 180, vx = addArt.lip.x * aw - aw / 2, vy = addArt.lip.y * ah - ah / 2;
  const tx = pour.x - (addL + aw / 2 + vx * Math.cos(a) - vy * Math.sin(a)), ty = pour.y - (addT + ah / 2 + vx * Math.sin(a) + vy * Math.cos(a));
  const hasCube = useHas(ASK_CUBE.src);
  const cubeW = Math.max(6, Math.round(cw * CUBE_OF_CUP)), cubeH = Math.round(cubeW / ASK_CUBE.ratio);
  const back = L.things.base - L.things.given;
  // Slid back it is further away: its size at the edge (1 / NEAR), its baseline kept on the table (scaled from its bottom).
  const cupStyle = useAnimatedStyle(() => ({ transform: [{ translateY: -slide.value * back + (ch * slide.value * (1 - 1 / NEAR)) / 2 }, { scale: 1 - slide.value * (1 - 1 / NEAR) }] }));
  const adderStyle = useAnimatedStyle(() => ({ transform: [{ translateX: tilt.value * tx }, { translateY: tilt.value * ty }, { rotate: `${TILT[act.tray.add] * tilt.value}deg` }] }));
  const restShade = useAnimatedStyle(() => ({ opacity: 1 - tilt.value }));
  const streamStyle = useAnimatedStyle(() => ({ opacity: tilt.value > 0.8 ? 1 : 0 }));
  const mixedStyle = useAnimatedStyle(() => ({ opacity: mix.value }));
  const rippleStyle = useAnimatedStyle(() => ({ opacity: ripple.value > 0 ? 0.9 * (1 - ripple.value) : 0, transform: [{ scale: 0.25 + 0.6 * ripple.value }] }));

  // The bubble: the partner's words stay closed until the end (or opened when their audio failed); “Sorry?” is no secret.
  const open = st.phase === 'done' || st.answerShown;
  const bubble = speaking || st.phase === 'act' || st.phase === 'check' || st.phase === 'done';
  const showText = st.partnerLine === 'repair' && speaking ? act.repair : open ? (st.phase === 'done' ? `${act.answer} ${act.thanks}`.trim() : act.answer) : '';
  const smile = st.actOk && st.phase === 'done'; // after “Oh, thanks!” (its mouth moves while it plays)
  // A picture not on the phone (offline, not downloaded yet): the buttons still prepare the drink — say so, never block.
  const noPictures = (st.phase === 'act' || st.phase === 'check') && !(hasCup && hasAdd);
  const picsFailed = useRemoteImagesFailed([remoteOf(cupArt.src), remoteOf(cupArt.mixed), remoteOf(addArt.src)].filter(Boolean).join(' '));
  return <View testID="s2-scene" style={[s.scene, { height: h }]} onLayout={e => { setW(e.nativeEvent.layout.width); if (!keyboard) report?.(rid, e.nativeEvent.layout.height / Math.max(art, 0.01)); }}>
    <Image source={act.tray.drink === 'coffee' ? TABLE_PLACE.cafe : TABLE_PLACE.course} style={StyleSheet.absoluteFill} contentFit="cover" accessible={false} />
    {w > 0 ? <Animated.View style={[StyleSheet.absoluteFill, { transformOrigin: [L.fig.left + L.fig.w / 2, L.fig.top + L.fig.originY, 0] }, zoomStyle]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <PartnerFigure who={task.replyBy!} pose={pose} ready={ready || standIn} box={L.fig} text={lineText} playing={playing && speaking} smile={smile} listening={recording && st.phase === 'ask'} />
    </Animated.View> : null}
    {/* The owner's table edge dips towards the sides (TABLE_FRONT.dip): the edge passes through the lower hand's fingertips,
        never under them (review 18 Dec: the right hand hung over the wood) — as S1 and S3. */}
    {w > 0 ? <TableFront w={w} table={tableUnder(w, L.band, L.fig.left + HANDS_X[0] * L.fig.w, L.fig.left + HANDS_X[1] * L.fig.w)} /> : null}
    {w > 0 ? <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={StyleSheet.absoluteFill}>
      {hasCup ? <Animated.View style={[{ position: 'absolute', left: cupL, top: cupT, width: cw, height: ch }, cupStyle]}>
        <Contact w={cw} />
        <Art src={cupArt.src} />
        {cupArt.mixed ? <Animated.View style={[StyleSheet.absoluteFill, mixedStyle]}><Art src={cupArt.mixed} /></Animated.View> : null}
      </Animated.View> : null}
      {hasAdd ? <Animated.View style={[{ position: 'absolute', left: addL, top: addT, width: aw, height: ah }, restShade]}><Contact w={aw} /></Animated.View> : null}
      {/* The effects only with both pictures there (no stream out of nothing). */}
      {hasCup && hasAdd ? milk ? <Animated.View style={[s.stream, { left: Math.round(pour.x - 1.5), top: Math.round(pour.y), height: Math.max(0, Math.round(surf.y - pour.y)) }, streamStyle]} />
        : hasCube ? <>
          {/* The cubes are clipped at the tea's surface line: below it they sink out of sight. */}
          <View style={[s.cubes, { height: Math.round(surf.y) }]}>
            {Array.from({ length: CUBES }, (_, i) => <Cube key={i} i={i} drop={drop} from={pour} to={surf} w={cubeW} h={cubeH} />)}
          </View>
          <Animated.View style={[s.ripple, { left: surf.x - surf.rx, top: surf.y - surf.ry, width: surf.rx * 2, height: surf.ry * 2, borderRadius: surf.rx }, rippleStyle]} />
        </> : null : null}
      {hasAdd ? <Animated.View style={[{ position: 'absolute', left: addL, top: addT, width: aw, height: ah }, adderStyle]}><Art src={addArt.src} /></Animated.View> : null}
    </View> : null}
    {w > 0 && noPictures ? <View style={[s.noPic, { top: h - EDGE - NO_PIC_H }]} accessibilityLiveRegion="polite">
      <Text style={s.noPicText} numberOfLines={2}>{picsFailed ? PICTURE_FAILED : PICTURE_LOADING} Düymələrlə hazırla.</Text>
    </View> : null}
    {w > 0 && bubble ? <View style={[s.bubble, { left: L.bubble.left, top: L.bubble.top, width: L.bubble.width }]} accessibilityLabel={showText ? `${t.name()}: ${showText}` : `${t.name()} danışır`}>
      <Text style={s.bubbleName} numberOfLines={1}>{t.name()}</Text>
      {showText ? <Text style={s.bubbleText}>{showText}</Text> : <View style={s.closed}><View style={[s.bar, { width: '80%' }]} /><View style={[s.bar, { width: '50%' }]} /></View>}
      {/* ▶ again while the answer can be heard again (act, practice); not on “Sorry?” and not at the end. */}
      {(st.partnerLine !== 'repair' || !speaking) && st.phase !== 'done' ? <View style={s.bubbleRow}>
        <SoundButton size={BUBBLE_PLAY} playing={playing && speaking} label={`${t.name()} — dinlə`} onPress={t.replay} />
        <SpeedPill rate={rate} onRate={onRate} />
      </View> : null}
      <View style={s.tail} />
    </View> : null}
  </View>;
}

// ───────────── the panel and the footer ─────────────

/** The panel's line in words for the current step. */
function dockLine(t: S2Controller, recording: boolean): { text: string; muted?: boolean; lit?: boolean } {
  const { st, aux, act, task } = t;
  if (aux.opening) return { text: 'Dinlə…', muted: true };
  if (st.phase === 'answer') return { text: act.steps.listen, muted: true };
  if (st.phase === 'check') return { text: act.steps.done, muted: true };
  if (aux.msg) return { text: aux.msg };
  if (recording) return { text: 'Danışırsan…' };
  if (st.partnerSpeaking) return { text: 'Dinlə…', muted: true };
  if (st.notice === 'wrong') return { text: `Bir də soruş · ${PRACTICE_NOTE}` };
  if (st.sampled) return { text: `Nümunə: ${task.rule.answers[0]}`, lit: true };
  if (st.helped && task.hint) return { text: task.hint, lit: true };
  return { text: st.mode === 'written' ? 'Sualını yaz' : 'Basılı saxla və danış' };
}

/** The footer of S2: the ask panel (Yaz · line · small mic), the act's buttons, the wrong panel, the practice panel or
 *  “Davam et” at the end. */
export function S2Footer({ t, playing, recording, onBusy, suspended, snug, onNext, onRule, onExplain, onReport, collapsed, onCollapse, onExpand, onPlayTake }: {
  t: S2Controller; playing: boolean; recording: boolean; onBusy: (busy: boolean) => void; suspended: boolean; snug: boolean;
  onNext: () => void; onRule?: () => void; onExplain?: () => void; onReport: () => void; collapsed: boolean; onCollapse: () => void; onExpand: () => void;
  onPlayTake: (uri: string) => void;
}) {
  const { st, aux, act } = t;
  const panel = { onReport, collapsed, onCollapse, onExpand };
  // The footer keeps the tallest height it had on this card (the ask panel), so the room above never grows and the scene
  // never moves or resizes between the steps. A shorter step (the act's buttons) starts where the ask panel started, right
  // under the scene, and the spare room goes to the screen's bottom edge (least seen); “Davam et” stays at the bottom like
  // every main button. The result panels (wrong question, practice) are sheets of their own.
  const [tall, setTall] = useState({ key: '', h: 0 });
  const hold = (node: ReactNode, end = false) => <View style={{ minHeight: tall.key === t.cardKey ? tall.h : 0, justifyContent: end ? 'flex-end' : 'flex-start' }}
    onLayout={e => { const h = e.nativeEvent.layout.height; if (tall.key !== t.cardKey || h > tall.h + 0.5) setTall({ key: t.cardKey, h }); }}>{node}</View>;
  // AGENTS 7: after the answer the button is green when the task's result is right (as on S1 / S3 / L1, ResultPanel's
  // 'correct'); a partial question or practice after a wrong one keeps the orange forward button (ResultPanel's partial / neutral).
  // No arrow, like every after-answer button (the arrow is for forward buttons of teaching cards).
  if (st.phase === 'done') return hold(<MainButton label="Davam et" tone={st.askResult?.correct && !st.askResult.partial ? 'green' : undefined} onPress={onNext} />, true);
  // The first graded question was wrong: the shared wrong panel; the answer itself is not shown (first wrong).
  if (st.phase === 'ask' && st.wrongPanel) return <ResultPanel tone="wrong" title="Bir daha baxaq" short={aux.graded?.short} mine={aux.said || undefined}
    onRule={onRule} onExplain={onExplain} onContinue={t.retryAsk} continueLabel="Yenidən cəhd et"
    actions={<Capsule small label="Davam et" onPress={t.continueOn} disabled={st.partnerSpeaking} />} {...panel} />;
  // A wrong act: practice only — the grey panel, never red, nothing stored.
  if (st.phase === 'check' && st.actPractice) return <ResultPanel tone="neutral" title="Bir də dinlə"
    short={`${t.name()} nə dedi? Yenidən dinlə və ${DO_AGAIN[modeOf(t)]}.\n${PRACTICE_NOTE}`}
    actions={<View style={s.row}>
      <Capsule small icon="play" label="Yenidən dinlə" onPress={t.replay} disabled={st.partnerSpeaking} />
      {st.answerFailed && !st.answerShown ? <Capsule small icon="doc" label="Mətni göstər" onPress={t.showAnswer} /> : null}
    </View>}
    onContinue={st.partnerSpeaking ? undefined : t.retryAct} continueLabel="Yenidən cəhd et" {...panel} />;
  if (st.phase === 'act') {
    const ready = canAct(st);
    if (!ready && !st.partnerSpeaking) return hold(<View style={s.failBox} accessibilityLiveRegion="polite">
      <Text style={[s.labelText, s.center]}>Səs çalınmadı. {NOT_HEARD[modeOf(t)]}</Text>
      <View style={s.row}>
        <Capsule small icon="retry" label="Yenidən dinlə" onPress={t.replay} />
        {st.answerFailed ? <Capsule small icon="doc" label="Mətni göstər" onPress={t.showAnswer} /> : null}
      </View>
    </View>);
    // Faza 2 S2.sec: the cards, all alike (nothing says which one the answer names); S2.qeyd: the line is written in the
    // card's field (S2NoteField, above the footer) — the footer keeps only the step's line.
    if (t.task.screen === 'S2.sec' && act.pick) return hold(<View style={{ gap: snug ? 4 : 8 }}>
      <Text style={[s.labelText, s.center, !ready && s.labelMuted]}>{ready ? act.steps.prepare : 'Dinlə…'}</Text>
      <View style={s.row}>{act.pick.options.map(x => <Capsule key={x} label={withNames(x)} onPress={() => t.choose(x)} disabled={!ready} />)}</View>
    </View>);
    if (t.task.screen === 'S2.qeyd') return hold(<Text style={[s.labelText, s.center, !ready && s.labelMuted]}>{ready ? act.steps.prepare : 'Dinlə…'}</Text>);
    const addLabel = act.tray?.add === 'milk' ? 'Süd qat' : 'Şəkər qat';
    return hold(<View style={{ gap: snug ? 4 : 8 }}>
      <Text style={[s.labelText, s.center, !ready && s.labelMuted]}>{ready ? act.steps.prepare : 'Dinlə…'}</Text>
      {/* The two ways look alike (same size, same tone): nothing here says which one fits the answer. */}
      <View style={s.row}>
        {aux.poured ? <Capsule icon="retry" label="Yeni fincan" onPress={t.freshCup} disabled={!ready} />
          : <Capsule label={addLabel} onPress={t.pour} disabled={!ready} />}
        <Capsule label={`${t.name('dat')} ver`} onPress={t.give} disabled={!ready} />
      </View>
    </View>);
  }
  if (st.phase === 'answer' || st.phase === 'check') {
    const l = dockLine(t, recording);
    return hold(<View style={s.panel}><View style={s.label}><Text style={[s.labelText, l.muted && s.labelMuted]}>{l.text}</Text></View></View>);
  }
  // ask (and the moment before it: the same panel, not yet open — so the footer's height is right from the first frame)
  // Typing: the keyboard takes the room, so the footer is only its one button (no held height — rule 9 at 360×640).
  if (aux.typing) return <Capsule tone="ghost" small={snug} icon="mic" label="Danışaraq soruş" onPress={t.speak} disabled={st.mode === 'written'} />;
  const l = dockLine(t, recording);
  const open = !st.micLocked && !playing;
  return hold(<View style={{ gap: snug ? 4 : 8 }}>
    <View style={[s.panel, open && s.panelOn]}>
      <Capsule iconOnly icon="edit" label="Yaz" accessibilityLabel="Yazaraq soruş" onPress={t.write} disabled={st.phase === 'intro'} />
      <View style={s.label} accessibilityLiveRegion="polite">
        <Text style={[s.labelText, l.muted && s.labelMuted, l.lit && s.labelLit]}>{l.text}</Text>
      </View>
      {st.mode === 'spoken' ? <HoldToTalk small onMessage={t.onMicMessage} onFinal={t.onFinal} onRecording={t.onRecording} onBusyChange={onBusy} suspended={suspended} disabled={!open} /> : null}
    </View>
    <View style={s.row}>
      {aux.take ? <Capsule tone="ghost" small={snug} icon="play" label="Özünü dinlə" onPress={() => { t.selfListen(); onPlayTake(aux.take); }} disabled={recording} /> : null}
      {st.mode === 'spoken' ? <Capsule tone="ghost" small={snug} icon="micOff" label="İndi danışa bilmirəm" onPress={t.cantSpeak} disabled={recording} /> : null}
    </View>
  </View>);
}

const s = StyleSheet.create({
  scene: { alignSelf: 'stretch', borderRadius: 22, overflow: 'hidden', backgroundColor: d.purpleSoft },
  // L1's contact shadow round its 52 pt cup (−8 / −8, 14 high, 6 below), scaled with the thing (L1Boards b.contact).
  contact: { position: 'absolute', left: '-15%', right: '-15%' },
  stream: { position: 'absolute', width: 3, borderRadius: 1.5, backgroundColor: scene.milk },
  cubes: { position: 'absolute', left: 0, right: 0, top: 0, overflow: 'hidden' },
  ripple: { position: 'absolute', borderWidth: 1.5, borderColor: scene.sugar },
  // The bubble as L1's scene bubbles (white, 24 round, the same shadow; its tail towards the one who speaks).
  bubble: { position: 'absolute', backgroundColor: d.surface, borderRadius: 24, paddingVertical: 8, paddingHorizontal: 10, gap: 4,
    shadowColor: d.shadow, shadowOpacity: .18, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 3 },
  tail: { position: 'absolute', right: -7, top: 18, width: 0, height: 0, borderTopWidth: 7, borderBottomWidth: 7, borderLeftWidth: 7,
    borderTopColor: 'transparent', borderBottomColor: 'transparent', borderLeftColor: d.surface },
  bubbleName: { fontSize: 14, lineHeight: 18, color: d.title, ...font.extrabold },
  bubbleText: { fontSize: 15, lineHeight: 20, color: d.ink, ...font.extrabold },
  bubbleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  closed: { gap: 5, paddingVertical: 3 },
  bar: { height: 8, borderRadius: 4, backgroundColor: d.border },
  // A picture not downloaded: a quiet note on the table (never red, never a block).
  noPic: { position: 'absolute', left: EDGE, right: EDGE, alignItems: 'center' },
  noPicText: { fontSize: 13, lineHeight: 17, color: d.inkSoft, ...font.semibold, textAlign: 'center', backgroundColor: tk.card, borderRadius: 12, paddingHorizontal: 8, paddingVertical: 4, overflow: 'hidden' },
  // The confirmation over the task's “ask” line: the line's own height (v2Line 23 pt: 21 + 2), so nothing moves; on the
  // reserved room's last line, right above the scene (a 2-line ask line leaves its spare line between the text lines).
  strip: { position: 'absolute', left: 0, bottom: 0, maxWidth: '100%', flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 1, borderRadius: 12, backgroundColor: d.green },
  stripPractice: { backgroundColor: tk.card, borderWidth: 1, borderColor: d.border, paddingVertical: 0 },
  stripText: { flexShrink: 1, fontSize: 15, lineHeight: 21, color: d.surface, ...font.extrabold },
  stripTextPractice: { color: d.inkSoft },
  failBox: { gap: 8, alignItems: 'center', padding: 10, borderRadius: 18, backgroundColor: d.purpleTint, borderWidth: 1.5, borderColor: d.purpleSoft },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  center: { textAlign: 'center' },
  panel: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 6, paddingRight: 6, paddingLeft: 8, borderRadius: 999, backgroundColor: d.purpleTint, borderWidth: 1.5, borderColor: d.purpleSoft },
  panelOn: { backgroundColor: d.surface, borderColor: tk.ring },
  label: { flex: 1, minWidth: 0 },
  labelText: { fontSize: 16, lineHeight: 21, color: d.title, ...font.extrabold },
  labelMuted: { color: d.purpleDisabledText },
  labelLit: { color: d.purple },
});
