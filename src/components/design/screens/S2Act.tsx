// V2 S2 “Soruş və hazırla” (pilot u6d2_c07; plan docs/ekran-v2/vizual/v3/S2_plan.md; owner 18 Dec 2026,
// SAHIB_QERARLARI_18DEK.md §2, §4, §5, §11). The learner asks the named partner at the table, hears the hidden answer and
// prepares the drink by it. One task = ONE result: the first graded question (src/utils/screens/askAct.ts, the rules and
// their tests: scripts/check-screen-askact.cjs). Kept out of DesignLesson.tsx, as S3 (Codex: the screens' states must not
// all grow inside it); DesignLesson places the pieces: the scene (S2Stage), the typing field, the footer (S2Footer).
//  - The scene is an interactive life scene (§2: S1 is face to face, S3 a dialogue): the place, the partner behind the
//    table, the cup and the thing to add ON the table. A light zoom on the partner while they speak; the table and the
//    things on it stay in view (they are outside the zoom).
//  - A right question: a compact green strip on the scene — no result panel splitting it. A wrong one: the wrong panel
//    (“Yenidən cəhd et” asks again as practice, “Davam et” lets the partner answer). A wrong act: the grey practice panel.
//  - The cup and the thing to add look the same whatever the answer: nothing on the table gives the answer away.
//  - Pictures: WAITING (SCREENS_WAITING). Tessa has no table pose yet (her close face stands in, behind the table); the
//    cup, the milk jug and the sugar bowl are drawn shapes in the colours measured from the approved props sheet
//    (docs/ekran-v2/vizual/chatgpt/props_coffee.webp; tea: assets/screens/l1/tea_cup.webp) until its crops come in.
import { useContext, useEffect, useId, useMemo, useRef, useState } from 'react';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import Svg, { Ellipse, Path, Rect } from 'react-native-svg';
import { Text } from '../../AppText';
import { withNames } from '../../../config/characters';
import type { AskActData, VoiceTask } from '../../../data/designLessonTypes';
import { TABLE_ART, TABLE_PLACE, TABLE_RATIO } from '../../../data/screens/tableArt';
import { TALKING_FACES } from '../../../data/talkingFaces';
import type { Graded } from '../../../utils/designLesson';
import { askActReducer, canAct, initAskAct, LINE_START_LIMIT, lineCutOff, resultToStore, type AskActAction, type AskActState, type AskResult, type LineWatch } from '../../../utils/screens/askAct';
import { dropTake } from '../../../utils/screens/ownTake';
import type { SpokenAnswer, UnverifiedRecording } from '../../../utils/speechTurn';
import HoldToTalk from '../HoldToTalk';
import { ResultPanel } from '../LessonSheets';
import { ArtReport, useArtFit } from '../fit';
import { AudioBar, Capsule, MainButton } from '../parts';
import { FaceLayers, KEYBOARD_FACE_H, SCENE_FACE_H, useFace } from '../TalkingFace';
import { TableFront, tableShape } from './TableScene';
import { PRACTICE_NOTE } from './practice';
import Icon from '../Icons';
import { d, font, talk as tk } from '../theme';

type Partner = 'G' | 'B' | 'F';
type ActTask = VoiceTask & { act: AskActData; replyBy: Partner };
const ROLE = { G: 'girl', B: 'boy', F: 'friend' } as const;
/** The act's two choices: give the drink as it is, or with the thing added. */
const PLAIN = 'plain', ADDED = 'added';
/** The first line of the task text stays readable before the mic opens. */
const START_DELAY = 400;
/** The table's top edge, as a share of the scene's height (the cup and the jug stand on it). */
const TABLE_SHARE = 0.27, TABLE_MIN = 30, FIG_TOP = 6;
/** Zoom on the partner while they speak (§2: light, the table and its things stay in view). */
const ZOOM = 1.06;
/** Placeholder drink colours, measured from the approved props sheet (props_coffee.webp, 16-colour quantise: black coffee,
 *  coffee with milk, the cup, its shade, the jug, the outline) and the app's tea cup (assets/screens/l1/tea_cup.webp). */
const PROP = { coffee: '#231913', latte: '#C08556', cup: '#FCF5EF', cupShade: '#CDB7B0', jug: '#EFE8E5', line: '#B0A9AA',
  tea: '#D86000', teaDark: '#783000', sugar: '#FFFFFF' } as const;

export const isActTask = (t: unknown): t is ActTask => {
  const v = t as VoiceTask | null;
  return Boolean(v && v.type === 'voice' && v.screen === 'S2.hazirla' && v.act && (v.replyBy === 'G' || v.replyBy === 'B' || v.replyBy === 'F'));
};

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
};
const freshAux = (): Aux => ({ typing: false, text: '', msg: '', said: '', graded: null, poured: false, take: '' });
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
  const initial = useMemo(() => (task ? initAskAct({ taskId: task.id, choices: [PLAIN, ADDED], rightChoice: task.act.tray.right === 'added' ? ADDED : PLAIN }) : null), [key]); // eslint-disable-line react-hooks/exhaustive-deps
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
  useEffect(() => {
    if (!task) return;
    const id = setTimeout(() => apply([{ type: 'start' }]), o.audit ? 0 : START_DELAY);
    return () => clearTimeout(id);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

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
    if (o.audit) { watch.current = null; apply([{ type: 'partnerEnd' }]); return; } // screen check: silent, the scene moves on at once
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
    apply([{ type: 'tech' }], () => ({ msg: text }));
  };
  const give = () => { o.stopAudio(); apply([{ type: 'act', choice: aux.poured ? ADDED : PLAIN }]); };

  return task && st ? {
    task, st, aux, act: task.act,
    /** The partner's name in a case, for the buttons and lines (“Tessaya”). */
    name: (kind: 'nom' | 'dat' = 'nom') => withNames(kind === 'dat' ? `{${task.replyBy}:dat}` : `{${task.replyBy}}`),
    ask, onFinal, onRecording, onMicMessage, setAux, give,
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

/** A cup on its saucer, `w` wide; the drink's top in `fill` (the added one fades in over it). */
function Cup({ w, drink, mixed, mix }: { w: number; drink: string; mixed: string; mix: { value: number } }) {
  const h = Math.round(w * 0.72);
  const top = useAnimatedStyle(() => ({ opacity: mix.value }));
  const body = `M${w * 0.14} ${h * 0.3} L${w * 0.24} ${h * 0.84} Q${w * 0.5} ${h * 0.94} ${w * 0.76} ${h * 0.84} L${w * 0.86} ${h * 0.3} Z`;
  const surface = (fill: string) => <Svg width={w} height={h} style={StyleSheet.absoluteFill}><Ellipse cx={w * 0.5} cy={h * 0.3} rx={w * 0.33} ry={h * 0.08} fill={fill} /></Svg>;
  return <View style={{ width: w, height: h }}>
    <Svg width={w} height={h} style={StyleSheet.absoluteFill}>
      <Ellipse cx={w * 0.5} cy={h * 0.9} rx={w * 0.48} ry={h * 0.09} fill={PROP.cupShade} />
      <Ellipse cx={w * 0.5} cy={h * 0.87} rx={w * 0.44} ry={h * 0.07} fill={PROP.cup} />
      <Path d={`M${w * 0.84} ${h * 0.42} q${w * 0.17} ${h * 0.02} ${w * 0.1} ${h * 0.2} t${-w * 0.14} ${h * 0.12}`} fill="none" stroke={PROP.cup} strokeWidth={w * 0.05} />
      <Path d={body} fill={PROP.cup} stroke={PROP.line} strokeWidth={1} />
      <Ellipse cx={w * 0.5} cy={h * 0.3} rx={w * 0.36} ry={h * 0.1} fill={PROP.cup} stroke={PROP.line} strokeWidth={1} />
    </Svg>
    {surface(drink)}
    <Animated.View style={[StyleSheet.absoluteFill, top]}>{surface(mixed)}</Animated.View>
  </View>;
}

/** The thing to add: a milk jug or a sugar bowl, `w` wide. */
function Adder({ w, add }: { w: number; add: AskActData['tray']['add'] }) {
  const h = Math.round(w * 1.0);
  if (add === 'sugar') return <Svg width={w} height={h}>
    <Ellipse cx={w * 0.5} cy={h * 0.88} rx={w * 0.46} ry={h * 0.08} fill={PROP.cupShade} />
    <Path d={`M${w * 0.08} ${h * 0.45} Q${w * 0.12} ${h * 0.88} ${w * 0.5} ${h * 0.88} Q${w * 0.88} ${h * 0.88} ${w * 0.92} ${h * 0.45} Z`} fill={PROP.jug} stroke={PROP.line} strokeWidth={1} />
    <Ellipse cx={w * 0.5} cy={h * 0.45} rx={w * 0.42} ry={h * 0.08} fill={PROP.sugar} stroke={PROP.line} strokeWidth={1} />
    {[0.36, 0.5, 0.62].map((x, i) => <Rect key={i} x={w * x - w * 0.05} y={h * (0.36 + (i % 2) * 0.03)} width={w * 0.1} height={w * 0.1} fill={PROP.sugar} stroke={PROP.line} strokeWidth={0.8} />)}
  </Svg>;
  return <Svg width={w} height={h}>
    <Ellipse cx={w * 0.5} cy={h * 0.92} rx={w * 0.4} ry={h * 0.06} fill={PROP.cupShade} />
    <Path d={`M${w * 0.2} ${h * 0.18} L${w * 0.06} ${h * 0.1} L${w * 0.24} ${h * 0.28} Q${w * 0.14} ${h * 0.88} ${w * 0.5} ${h * 0.9} Q${w * 0.8} ${h * 0.88} ${w * 0.74} ${h * 0.2} Z`} fill={PROP.jug} stroke={PROP.line} strokeWidth={1} />
    <Path d={`M${w * 0.74} ${h * 0.32} q${w * 0.24} ${h * 0.06} ${w * 0.06} ${h * 0.4}`} fill="none" stroke={PROP.jug} strokeWidth={w * 0.07} />
    <Ellipse cx={w * 0.47} cy={h * 0.2} rx={w * 0.26} ry={h * 0.05} fill={PROP.sugar} stroke={PROP.line} strokeWidth={1} />
  </Svg>;
}

/** The partner behind the table: İlora / Lamir in their table pose; Tessa (no table pose yet) by her close face. */
function PartnerFigure({ who, w, h, top, text, playing, smile }: { who: Partner; w: number; h: number; top: number; text: string; playing: boolean; smile: boolean }) {
  const pose = who === 'G' ? TABLE_ART.ilora : who === 'B' ? TABLE_ART.lamir : null;
  const ph = h - top - FIG_TOP + 1;
  const pw = pose ? Math.round(ph * TABLE_RATIO) : Math.round(ph * 1.05);
  const { mouth, closed, breathe } = useFace(ROLE[who], text, playing, smile, ph);
  return <Animated.View style={[{ position: 'absolute', width: pw, height: pose ? ph : pw, top: FIG_TOP, left: Math.round((w - pw) / 2) }, breathe]}>
    <Image source={pose ? pose.src : TALKING_FACES[who].base} style={StyleSheet.absoluteFill} contentFit="fill" accessible={false} />
    <FaceLayers face={TALKING_FACES[who]} mouth={mouth} closed={closed} sz={pw} />
  </Animated.View>;
}

/** The scene: the place, the partner (zoomed a little while they speak), the table with the cup and the thing to add,
 *  the partner's bubble (words closed until the end, or opened when their audio failed), the green strip. */
export function S2Stage({ t, playing, rate, onRate, keyboard }: { t: S2Controller; playing: boolean; rate: number; onRate: () => void; keyboard: boolean }) {
  const { st, aux, act, task } = t;
  const art = useArtFit();
  const report = useContext(ArtReport); const rid = useId();
  useEffect(() => () => report?.(rid, 0), [report, rid]);
  useEffect(() => { if (keyboard) report?.(rid, 0); }, [keyboard, report, rid]);
  const [w, setW] = useState(0);
  const h = keyboard ? KEYBOARD_FACE_H : Math.round(SCENE_FACE_H * art);
  const top = Math.max(TABLE_MIN, Math.round(h * TABLE_SHARE));
  const still = useReducedMotion();
  const speaking = st.partnerSpeaking;
  const lineText = st.partnerLine === 'repair' ? act.repair : st.partnerLine === 'thanks' ? act.thanks : act.answer;

  // Zoom on the partner while they speak (the table and its things are outside the zoom).
  const zoom = useSharedValue(1);
  useEffect(() => { zoom.value = still ? 1 : withTiming(speaking ? ZOOM : 1, { duration: 450, easing: Easing.inOut(Easing.quad) }); }, [speaking, still, zoom]);
  const zoomStyle = useAnimatedStyle(() => ({ transform: [{ scale: zoom.value }] }));

  // The thing poured in: the jug tilts over the cup and back, the drink's top changes (milk) or the cubes go in (sugar).
  const mix = useSharedValue(0), tilt = useSharedValue(0);
  useEffect(() => {
    if (!aux.poured) { mix.value = 0; tilt.value = 0; return; }
    if (still) { mix.value = 1; return; }
    tilt.value = withSequence(withTiming(1, { duration: 350 }), withDelay(600, withTiming(0, { duration: 350 })));
    mix.value = withDelay(300, withTiming(1, { duration: 700 }));
  }, [aux.poured, still, mix, tilt]);
  // Given: the cup slides to the partner (the act's choice), and comes back for another try.
  const given = st.choice !== null && (st.phase === 'check' || st.phase === 'done');
  const slide = useSharedValue(0);
  useEffect(() => { slide.value = still ? (given ? 1 : 0) : given ? withSpring(1, { damping: 14, stiffness: 120 }) : withTiming(0, { duration: 300 }); }, [given, still, slide]);

  const cw = Math.max(36, Math.min(76, Math.round(top * 1.15))), aw = Math.round(cw * 0.8);
  const gap = Math.round(cw * 0.5);
  const cupStyle = useAnimatedStyle(() => ({ transform: [{ translateY: -slide.value * top * 0.75 }, { scale: 1 - 0.2 * slide.value }] }));
  const adderStyle = useAnimatedStyle(() => ({ transform: [{ translateX: -tilt.value * (gap + cw * 0.35) }, { translateY: -tilt.value * cw * 0.35 }, { rotate: `${-38 * tilt.value}deg` }] }));
  const streamStyle = useAnimatedStyle(() => ({ opacity: tilt.value > 0.8 ? 1 : 0 }));
  const drink = act.tray.drink === 'tea' ? PROP.tea : PROP.coffee;
  // Sugar does not change the tea's colour: a darker, stirred top shows it went in.
  const mixed = act.tray.drink === 'tea' ? (act.tray.add === 'sugar' ? PROP.teaDark : PROP.tea) : PROP.latte;

  // The bubble: the partner's words stay closed until the end (or opened when their audio failed); “Sorry?” is no secret.
  const open = st.phase === 'done' || st.answerShown;
  const bubble = speaking || st.phase === 'act' || st.phase === 'check' || st.phase === 'done';
  const showText = st.partnerLine === 'repair' && speaking ? act.repair : open ? (st.phase === 'done' ? `${act.answer} ${act.thanks}` : act.answer) : '';
  const smile = st.actOk && st.phase === 'done'; // after “Oh, thanks!” (its mouth moves while it plays)
  const strip = st.askOk && st.phase !== 'ask' && st.askResult;
  const practiceAsk = Boolean(strip && st.askResult && !st.askResult.correct);
  return <View style={[s.scene, { height: h }]} onLayout={e => { setW(e.nativeEvent.layout.width); if (!keyboard) report?.(rid, e.nativeEvent.layout.height / Math.max(art, 0.01)); }}>
    <Image source={act.tray.drink === 'coffee' ? TABLE_PLACE.cafe : TABLE_PLACE.course} style={StyleSheet.absoluteFill} contentFit="cover" accessible={false} />
    <Animated.View style={[StyleSheet.absoluteFill, zoomStyle]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {w > 0 ? <PartnerFigure who={task.replyBy} w={w} h={h} top={top} text={lineText} playing={playing && speaking} smile={smile} /> : null}
    </Animated.View>
    {w > 0 ? <TableFront w={w} table={tableShape(w, top)} /> : null}
    <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[s.props, { height: top + cw, gap }]}>
      <Animated.View style={cupStyle}><Cup w={cw} drink={drink} mixed={mixed} mix={mix} /></Animated.View>
      <Animated.View style={adderStyle}>
        <Adder w={aw} add={act.tray.add} />
        <Animated.View style={[s.stream, { left: Math.round(aw * 0.02), top: Math.round(aw * 0.1), height: Math.round(cw * 0.5), backgroundColor: act.tray.add === 'milk' ? PROP.cup : 'transparent' }, streamStyle]} />
      </Animated.View>
    </View>
    {bubble ? <View style={s.bubble} accessibilityLabel={showText ? `${t.name()}: ${showText}` : `${t.name()} danışır`}>
      <Text style={s.bubbleName} numberOfLines={1}>{t.name()}</Text>
      {showText ? <Text style={s.bubbleText}>{showText}</Text> : <View style={s.closed}><View style={[s.bar, { width: '70%' }]} /><View style={[s.bar, { width: '45%' }]} /></View>}
      {/* ▶ again while the answer can be heard again (act, practice); not on “Sorry?” and not at the end. */}
      {(st.partnerLine !== 'repair' || !speaking) && st.phase !== 'done' ? <View style={s.bubbleRow}>
        <AudioBar snug playing={playing && speaking} onPlay={t.replay} rate={rate} onRate={onRate} />
      </View> : null}
    </View> : null}
    {strip ? <View style={[s.strip, practiceAsk && s.stripPractice]} accessibilityLiveRegion="polite"
      accessibilityLabel={practiceAsk ? `Bu dəfə düzdür. ${PRACTICE_NOTE}` : 'Düzgündür'}>
      <Icon name="check" size={14} color={practiceAsk ? d.inkSoft : '#fff'} stroke={3} />
      <Text style={[s.stripText, practiceAsk && s.stripTextPractice]} numberOfLines={2}>
        {practiceAsk ? 'Bu dəfə düzdür · məşq' : st.askResult?.partial ? 'Fikrin aydındır' : st.askResult?.assisted ? 'Düzgündür · Köməklə' : 'Düzgündür'}{aux.said ? `: ${aux.said}` : ''}
      </Text>
    </View> : null}
  </View>;
}

// ───────────── the panel and the footer ─────────────

/** The panel's line in words for the current step. */
function dockLine(t: S2Controller, recording: boolean): { text: string; muted?: boolean; lit?: boolean } {
  const { st, aux, act, task } = t;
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
  if (st.phase === 'done') return <MainButton label="Davam et" onPress={onNext} arrow />;
  // The first graded question was wrong: the shared wrong panel; the answer itself is not shown (first wrong).
  if (st.phase === 'ask' && st.wrongPanel) return <ResultPanel tone="wrong" title="Bir daha baxaq" short={aux.graded?.short} mine={aux.said || undefined}
    onRule={onRule} onExplain={onExplain} onContinue={t.retryAsk} continueLabel="Yenidən cəhd et"
    actions={<Capsule small label="Davam et" onPress={t.continueOn} disabled={st.partnerSpeaking} />} {...panel} />;
  // A wrong act: practice only — the grey panel, never red, nothing stored.
  if (st.phase === 'check' && st.actPractice) return <ResultPanel tone="neutral" title="Bir də dinlə"
    short={`${t.name()} nə dedi? Yenidən dinlə və hazırla.\n${PRACTICE_NOTE}`}
    actions={<View style={s.row}>
      <Capsule small icon="play" label="Yenidən dinlə" onPress={t.replay} disabled={st.partnerSpeaking} />
      {st.answerFailed && !st.answerShown ? <Capsule small icon="doc" label="Mətni göstər" onPress={t.showAnswer} /> : null}
    </View>}
    onContinue={st.partnerSpeaking ? undefined : t.retryAct} continueLabel="Yenidən cəhd et" {...panel} />;
  if (st.phase === 'act') {
    const ready = canAct(st);
    if (!ready && !st.partnerSpeaking) return <View style={s.failBox} accessibilityLiveRegion="polite">
      <Text style={[s.labelText, s.center]}>Səs çalınmadı. Cavabı eşitmədən hazırlama.</Text>
      <View style={s.row}>
        <Capsule small icon="retry" label="Yenidən dinlə" onPress={t.replay} />
        {st.answerFailed ? <Capsule small icon="doc" label="Mətni göstər" onPress={t.showAnswer} /> : null}
      </View>
    </View>;
    const addLabel = act.tray.add === 'milk' ? 'Süd qat' : 'Şəkər qat';
    return <View style={{ gap: snug ? 4 : 8 }}>
      <Text style={[s.labelText, s.center, !ready && s.labelMuted]}>{ready ? act.steps.prepare : 'Dinlə…'}</Text>
      {/* The two ways look alike (same size, same tone): nothing here says which one fits the answer. */}
      <View style={s.row}>
        {aux.poured ? <Capsule icon="retry" label="Yeni fincan" onPress={t.freshCup} disabled={!ready} />
          : <Capsule label={addLabel} onPress={t.pour} disabled={!ready} />}
        <Capsule label={`${t.name('dat')} ver`} onPress={t.give} disabled={!ready} />
      </View>
    </View>;
  }
  if (st.phase === 'answer' || st.phase === 'check' || st.phase === 'intro') {
    const l = dockLine(t, recording);
    return <View style={s.panel}><View style={s.label}><Text style={[s.labelText, l.muted && s.labelMuted]}>{l.text}</Text></View></View>;
  }
  // ask
  if (aux.typing) return <Capsule tone="ghost" small={snug} icon="mic" label="Danışaraq soruş" onPress={t.speak} disabled={st.mode === 'written'} />;
  const l = dockLine(t, recording);
  const open = !st.micLocked && !playing;
  return <View style={{ gap: snug ? 4 : 8 }}>
    <View style={[s.panel, open && s.panelOn]}>
      <Capsule iconOnly icon="edit" label="Yaz" accessibilityLabel="Yazaraq soruş" onPress={t.write} />
      <View style={s.label} accessibilityLiveRegion="polite">
        <Text style={[s.labelText, l.muted && s.labelMuted, l.lit && s.labelLit]}>{l.text}</Text>
      </View>
      {st.mode === 'spoken' ? <HoldToTalk small onMessage={t.onMicMessage} onFinal={t.onFinal} onRecording={t.onRecording} onBusyChange={onBusy} suspended={suspended} disabled={!open} /> : null}
    </View>
    <View style={s.row}>
      {aux.take ? <Capsule tone="ghost" small={snug} icon="play" label="Özünü dinlə" onPress={() => { t.selfListen(); onPlayTake(aux.take); }} disabled={recording} /> : null}
      {st.mode === 'spoken' ? <Capsule tone="ghost" small={snug} icon="micOff" label="İndi danışa bilmirəm" onPress={t.cantSpeak} disabled={recording} /> : null}
    </View>
  </View>;
}

const s = StyleSheet.create({
  scene: { alignSelf: 'stretch', borderRadius: 22, overflow: 'hidden', backgroundColor: d.purpleSoft },
  props: { position: 'absolute', left: 0, right: 0, bottom: 0, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 6 },
  stream: { position: 'absolute', width: 4, borderRadius: 2 },
  bubble: { position: 'absolute', right: 8, top: 8, maxWidth: '48%', minWidth: 120, backgroundColor: tk.card, borderRadius: 18, padding: 8, gap: 4 },
  bubbleName: { fontSize: 14, lineHeight: 18, color: d.title, ...font.extrabold },
  bubbleText: { fontSize: 15, lineHeight: 20, color: d.ink, ...font.extrabold },
  bubbleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 6 },
  closed: { gap: 5, paddingVertical: 3 },
  bar: { height: 8, borderRadius: 4, backgroundColor: d.border },
  strip: { position: 'absolute', left: 8, top: 8, maxWidth: '50%', flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999, backgroundColor: d.green },
  stripPractice: { backgroundColor: tk.card, borderWidth: 1, borderColor: d.border },
  stripText: { flexShrink: 1, fontSize: 14, lineHeight: 18, color: '#fff', ...font.extrabold },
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
