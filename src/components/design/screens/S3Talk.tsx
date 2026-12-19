// V2 S3 “Mini dialoq” (owner's S1 → S3 → S2 task, 17 Dec 2026; approved mockup docs/ekran-v2/vizual/v3/S3.html, frames
// S3_01–S3_14; plan S3_plan.md). One talk = one task = ONE result (T10), stored once at the end (DesignLesson onDone).
//  - flow: src/utils/screens/dialogue.ts (pure reducer, scripts/check-screen-dialogue.cjs);
//  - one learner turn: src/utils/screens/dialogueTurn.ts (graded like a voice answer of its own, check-screens d4_c12);
//  - here: the controller (useS3Talk) that plays the partner's lines through the lesson's own `speak` (the board never
//    plays a sound itself), and the pieces DesignLesson places: the scene (S3Stage), the turn panel (S3Dock), the
//    Kömək capsule, the typing field and the result panel's per-turn rows.
// Partner lines play in the stranger's own voice (voiceRole voicedLines: the pictured stranger's voice, GIVE_ART_VOICE); samples are read by the narrator.
import { useContext, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import { Text } from '../../AppText';
import type { DialogueTurnData, VoiceTask } from '../../../data/designLessonTypes';
import { SPEAK_PLACE, SPEAK_PLACE_LIB, SPEAK_STRANGER } from '../../../data/screens/speakScene';
import { TABLE_PLACE, TABLE_RATIO } from '../../../data/screens/tableArt';
import { PLACE_LIB } from '../../../data/screens/placeLib';
import { situationParts, type Graded } from '../../../utils/designLesson';
import { resolveNames } from '../../../config/characters';
import { dialogueReducer, initDialogue, type DialogueAction, type DialogueState } from '../../../utils/screens/dialogue';
import { isTalk, judgeTurn, specOf, turnOf } from '../../../utils/screens/dialogueTurn';
import { dropTake } from '../../../utils/screens/ownTake';
import type { SpokenAnswer, UnverifiedRecording } from '../../../utils/speechTurn';
import HoldToTalk from '../HoldToTalk';
import { ResultPanel, type ResultPart } from '../LessonSheets';
import { PRACTICE_NOTE } from './practice';
import Icon from '../Icons';
import { ArtReport, useArtFit } from '../fit';
import { AudioBar, Capsule } from '../parts';
import { Avatar } from '../TaskScreens';
import { Seat, StrangerPose } from '../TalkingFace';
import { HANDS_X, TableFront, tableUnder } from './TableScene';
import { d, font, talk as tk } from '../theme';

type Talk = VoiceTask & { dialogue: NonNullable<VoiceTask['dialogue']> };

/** Scene sizes (mockup S3_plan (a) “Səhnə”; owner, 18 Dec 2026 — rule 25: the waiter was in too close a shot and the role
 *  card covered his shoulder): the waiter sits behind the café table like the S1 / L1 table scenes — his whole table pose
 *  (TABLE_ART, 700×1050) in the left window, the fingertips resting on the shared table's edge (TableFront), so the camera
 *  distance and his proportions are the S1 ones; the card column (COL_W: the role card and the 1x ▶ bar fit) stands right of
 *  the window and never covers him. The pose fills the window's width (FIG_W at 320 pt, wider on a wider phone) or the
 *  scene's height above the table's smallest top (TABLE_MIN of the height), whichever is smaller; the table fills the rest
 *  below his hands. SCENE_H at a 320 pt wide scene (taller than the mockup's 310: the empty band above the scene, rule 25),
 *  growing with the width; 150 pt with the keyboard up (a result panel up: the room above it, the lesson's fitting). */
const SCENE_H = 360, SCENE_W = 320, SCENE_MIN = 150, FIG_LEFT = 4, FIG_W = 148, FIG_TOP = 6, COL_W = 150, COL_GAP = 6, TABLE_MIN = 0.12;
/** The first line waits a little (the learner reads the card), the next ones follow the answer (S3_plan (c), interactive frame). */
const FIRST_DELAY = 800, NEXT_DELAY = 350;

type Note = 'unverified' | 'practice' | 'skipped';
type Aux = {
  /** The first line has started (the situation lines under the chip go, S3_plan (b)). */
  started: boolean;
  typing: boolean; text: string;
  /** Parts already said on the current turn (“✓ xoş söz · ○ halını da de”). */
  held: string[];
  /** A held part was written (the whole turn then counts as writing). */
  heldWritten: boolean;
  /** Kömək per turn: 1 = the hint (ordinary), 2 = Nümunə (makes the talk Köməklə). */
  help: Record<string, 1 | 2>;
  /** What the learner said or wrote on each turn (its last answer), and its verdict (explanations, result rows). */
  said: Record<string, string>; graded: Record<string, Graded>;
  /** The grey mark on the scene after a turn (never a full panel mid-talk). */
  note: { id: string; kind: Note } | null;
  /** A short message in the panel's line (not recognised, mic messages). */
  msg: string;
  /** The partner lines played in this run, in order (revealed at the end), and the step of the last one. */
  lines: string[]; lastStep: number;
  /** The learner's recordings of this run, by turn (the files: `takes` ref). */
  takes: Record<string, string>;
  /** The partner's own line that is playing ('' none; her mouth moves only then — never to the narrator's sample or the learner's take). */
  mouth: string;
};
const freshAux = (): Aux => ({ started: false, typing: false, text: '', held: [], heldWritten: false, help: {}, said: {}, graded: {}, note: null, msg: '', lines: [], lastStep: -1, takes: {}, mouth: '' });

/** `graded`: the wrong turn's verdict (wrong) or the slipped turn's (partial) — its error kind for the learning records. */
export type TalkStore = { outcome: NonNullable<DialogueState['outcome']>; written: boolean; graded?: Graded };

export function useS3Talk(o: {
  task: unknown; cardKey: string; audit: boolean; exam: boolean;
  /** The partner's line in their own voice (`onEnd`: the line is over — done, stopped or failed); an example, by the narrator. */
  sayLine: (text: string, rate: number, onEnd?: (heard: boolean) => void) => void; sayNarrator: (text: string) => void;
  stopAudio: () => void; playing: boolean;
  grade: (t: VoiceTask, value: string, spoken: boolean) => Graded;
  /** The first run ended: store its one result (once per card). */
  onDone: (r: TalkStore) => void;
  unknownText: string;
}) {
  const task = isTalk(o.task) ? (o.task as Talk) : null;
  const key = task ? `${o.cardKey}|${task.id}` : '';
  const initial = useMemo(() => (task ? initDialogue(specOf(task), { exam: o.exam }) : null), [key]); // eslint-disable-line react-hooks/exhaustive-deps
  const [box, setBox] = useState<{ key: string; st: DialogueState; aux: Aux } | null>(null);
  const cur = box && box.key === key ? box : initial ? { key, st: initial, aux: freshAux() } : null;
  const st = cur?.st ?? null, aux = cur?.aux ?? freshAux();

  /** Every change goes through the reducer, as a pure update of this card's talk (a stale card's state is never used).
   *  T10: the first wrong on a turn → only that turn again at once, as practice (the grey mark; the partner asks again
   *  when the turn has a repair line). `patch` gets whether that happened. */
  /** `decline`: a first wrong is not repeated but kept as the turn's mistake (“Davam et” with a part held). */
  const apply = (acts: DialogueAction[], patch?: (a: Aux, s: DialogueState, practiced: boolean) => Partial<Aux>, decline = false) => setBox(b => {
    const c = b && b.key === key ? b : initial ? { key, st: initial, aux: freshAux() } : null;
    if (!c) return b;
    let s = c.st; for (const a of acts) s = dialogueReducer(s, a);
    const practiced = s.phase === 'retryOffer' && !decline;
    if (s.phase === 'retryOffer') s = dialogueReducer(s, { type: decline ? 'continue' : 'retryTurn' });
    return { key, st: s, aux: { ...c.aux, ...(patch ? patch(c.aux, s, practiced) : {}) } };
  });
  const setAux = (patch: Partial<Aux>) => apply([], () => patch);

  // The learner's takes, per turn (“▶ Sən” in the result; aux.takes shows them); the files are deleted with the card or
  // a new run.
  const takes = useRef<Record<string, string>>({});
  const dropTakes = () => { Object.values(takes.current).forEach(dropTake); takes.current = {}; };
  useEffect(() => () => dropTakes(), [key]);

  // ---- partner lines: played through the lesson's speak; the line ends on its onEnd — done, stopped by a newer play of
  // it, or failed (an audio error is never the learner's mistake). A line cut by leaving the screen is played again with
  // its ▶ (its bubble stays).
  // A line keeps its own rate when it is played or heard again (S3.temir: the fast line stays fast — asking is the task).
  const rateOf = (line: string) => {
    const step = task?.dialogue.steps.find(x => x.kind === 'partner' && x.text === line);
    return step?.kind === 'partner' && step.rate ? step.rate : 0.85;
  };
  const playLine = (rate?: number) => {
    if (!st || st.phase !== 'partner' || !st.line) return;
    const seq = st.seq;
    if (o.audit) { apply([{ type: 'partnerEnd', seq }]); return; } // screen check: silent, the talk moves on at once
    setAux({ mouth: st.line.text });
    o.sayLine(st.line.text, rate ?? st.line.rate ?? 0.85, () => apply([{ type: 'partnerEnd', seq }], () => ({ mouth: '' })));
  };
  /** Another of her lines (no talk step); a newer sound reports no end, so every other sound calls `quiet`. */
  const sayPartner = (line: string, rate: number) => { setAux({ mouth: line }); o.sayLine(line, rate, () => setAux({ mouth: '' })); };
  const quiet = () => setAux({ mouth: '' });
  useEffect(() => {
    if (!st || st.phase !== 'partner' || !st.line) return;
    const line = st.line.text, step = st.step, first = !aux.started;
    const id = setTimeout(() => {
      apply([], a => ({ started: true, lines: a.lastStep === step ? a.lines : [...a.lines, line], lastStep: step }));
      playLine();
    }, o.audit ? 0 : first ? FIRST_DELAY : NEXT_DELAY);
    return () => clearTimeout(id);
  }, [key, st?.seq]); // eslint-disable-line react-hooks/exhaustive-deps

  // The first run's end: its one result, once (shouldStore — a practice run never stores).
  const stored = useRef('');
  useEffect(() => {
    if (!st?.done || st.practice || !st.outcome || stored.current === key) return;
    stored.current = key;
    const pick = st.outcome === 'wrong' || st.outcome === 'partial' ? Object.values(st.turns).find(t => t.graded && t.outcome === st.outcome)?.id : undefined;
    o.onDone({ outcome: st.outcome, written: st.written, graded: pick ? aux.graded[pick] : undefined });
  }, [st?.done]); // eslint-disable-line react-hooks/exhaustive-deps

  const learnerTurn: DialogueTurnData | undefined = task && st && st.phase === 'learner' ? turnOf(task, (st.spec.turns[st.step] as { id: string }).id) : undefined;
  const turnNo = task && st ? task.dialogue.steps.slice(0, st.done ? task.dialogue.steps.length : st.step + 1).filter(x => x.kind === 'learner').length : 0;
  const turnCount = task ? task.dialogue.steps.filter(x => x.kind === 'learner').length : 0;

  /** One answer on the current turn, spoken (recognised) or written. */
  const answer = (value: string, spoken: boolean) => {
    const c = cur; if (!task || !c || c.st.phase !== 'learner' || !learnerTurn) return;
    const seq = c.st.seq, id = learnerTurn.id;
    const j = judgeTurn(task, learnerTurn, c.aux.held, value, spoken, o.grade);
    if (j.kind === 'unknown') {
      // Not recognised: never a mistake. Typed, or with a part held → only a message; spoken → this turn is unverified.
      // On a practice repeat too (as S1): the first wrong stays, an unchecked repeat only gets a message.
      if (!spoken || c.aux.held.length || c.st.turnPractice) { setAux({ msg: o.unknownText, typing: !spoken && c.aux.typing }); return; }
      apply([{ type: 'unverified', seq, written: false }], () => ({ note: { id, kind: 'unverified' }, said: { ...c.aux.said, [id]: value.trim() }, msg: '' }));
      return;
    }
    if (j.kind === 'held') { setAux({ held: j.held, heldWritten: c.aux.heldWritten || !spoken, msg: '', typing: false, text: '' }); return; }
    apply([{ type: 'answer', seq, status: j.status, written: !spoken || c.aux.heldWritten, tag: j.tag }], (a, _s, practiced) => ({
      held: [], heldWritten: false, msg: '', typing: false, text: '',
      said: { ...a.said, [id]: j.text }, graded: { ...a.graded, [id]: j.graded },
      // The first wrong (T10) → the grey “Bir də de” mark; any other answer clears the last mark.
      note: practiced ? { id, kind: 'practice' } : null,
    }));
  };

  const onFinal = (a: SpokenAnswer): string | null => { answer(a.text, true); return null; };
  const onRecording = (r: UnverifiedRecording) => {
    const c = cur;
    if (!c || c.st.phase !== 'learner' || !learnerTurn) { dropTake(r.uri); return; }
    const id = learnerTurn.id;
    if (takes.current[id] && takes.current[id] !== r.uri) dropTake(takes.current[id]);
    takes.current[id] = r.uri;
    const taken = { ...c.aux.takes, [id]: r.uri };
    // A part held: nothing may be settled as unverified — only a message (as on S1).
    if (c.aux.held.length) { setAux({ takes: taken, msg: 'Səsin bu cihazda yoxlanmadı. Qalanını yaz və ya “Davam et” seç.' }); return; }
    // A practice repeat (T10) is never settled as unverified: the first wrong stays; only a message (as on S1).
    if (c.st.turnPractice) { setAux({ takes: taken, msg: 'Səsin bu cihazda yoxlanmadı. Yaz və ya “İndi danışa bilmirəm” seç.' }); return; }
    apply([{ type: 'unverified', seq: c.st.seq, written: false }], () => ({ takes: taken, note: { id, kind: 'unverified' }, msg: '' }));
  };
  /** “İndi danışa bilmirəm” (this turn is passed, the talk goes on) / with a part held “Davam et” (the incomplete
   *  answer is this turn's mistake: answer wrong, then the practice repeat is declined). */
  const pass = () => {
    const c = cur; if (!c || c.st.phase !== 'learner' || !learnerTurn) return;
    o.stopAudio();
    const id = learnerTurn.id;
    if (c.aux.held.length) {
      const seq = c.st.seq;
      // The incomplete answer is this turn's mistake; a first wrong is kept, not repeated (decline). A confirmed wrong
      // (practice repeat, exam) already moves on by itself — no extra “continue” that would pass the next turn.
      apply([{ type: 'answer', seq, status: 'wrong', written: c.aux.heldWritten }], a => ({ held: [], heldWritten: false, typing: false, text: '', msg: '', said: { ...a.said, [id]: a.held.join(' ') } }), true);
      return;
    }
    apply([{ type: 'continue' }], () => ({ note: { id, kind: 'skipped' }, typing: false, text: '', msg: '' }));
  };
  const help = () => {
    if (!learnerTurn || !st) return;
    const id = learnerTurn.id, level: number = aux.help[id] ?? 0;
    if (level === 0) { apply([{ type: 'hint', kind: 'ordinary' }], a => ({ help: { ...a.help, [id]: 1 } })); return; }
    apply([{ type: 'hint', kind: 'sample' }], a => ({ help: { ...a.help, [id]: 2 }, mouth: '' }));
    o.sayNarrator(learnerTurn.samples[0]);
  };
  const replay = (rate?: number) => {
    const c = cur; if (!c) return;
    if (c.st.phase === 'partner') { playLine(rate); return; }
    const last = c.aux.lines[c.aux.lines.length - 1];
    if (last) { apply([{ type: 'replay' }]); sayPartner(last, rate ?? rateOf(last)); }
  };
  /** A revealed line again, in the partner's voice (each ▶ its own line). While her line is still the talk's step
   *  (the closing line plays with the bubbles shown), ▶ plays that step again with its end, so the talk never stalls. */
  const replayLine = (line: string) => {
    const c = cur; if (!c) return;
    if (c.st.phase === 'partner') { playLine(); return; }
    apply([{ type: 'replay' }]); sayPartner(line, rateOf(line));
  };
  const restart = () => { o.stopAudio(); dropTakes(); apply([{ type: 'restartPractice' }], () => ({ ...freshAux(), started: true })); };

  return task && st ? {
    task, st, aux, takes: aux.takes, learnerTurn, turnNo, turnCount,
    place: SPEAK_PLACE_LIB[task.id] ? PLACE_LIB[SPEAK_PLACE_LIB[task.id]] : TABLE_PLACE[SPEAK_PLACE[task.id] ?? 'course'],
    // The pictured partner (one face, one person — owner, 18 Dec 2026); check-screens requires one for every S3 card.
    art: SPEAK_STRANGER[task.id] ?? 'cafeman',
    // S3.temir / S3.baslat: a character is the partner (İlora or Lamir at the table, their own face layers and voice).
    who: task.speaker === 'G' || task.speaker === 'B' ? task.speaker : undefined,
    answer, onFinal, onRecording, pass, help, replay, replayLine, restart, setAux, quiet,
    sample: (id: string) => turnOf(task, id)?.samples[0] ?? '',
  } : null;
}
export type S3Controller = NonNullable<ReturnType<typeof useS3Talk>>;

/** The turn's state in words (the panel's bold line). */
function panelLine(t: S3Controller, recording: boolean, micMsg: string): { text: string; muted?: boolean; lit?: boolean } {
  const { st, aux, learnerTurn } = t;
  if (st.done) return { text: 'Söhbət bitdi', muted: true };
  if (st.phase === 'partner') {
    const closing = st.step === st.spec.turns.length - 1;
    return { text: !aux.started ? 'Əvvəl dinlə' : closing ? 'Söhbət bitir' : 'Dinlə...', muted: true };
  }
  if (!learnerTurn) return { text: '' };
  if (aux.msg) return { text: aux.msg };
  if (micMsg) return { text: micMsg };
  if (recording) return { text: '' }; // the scene's “Danışırsan…” bubble says it (S3_plan (c) 3)
  const level = aux.help[learnerTurn.id] ?? 0;
  if (level === 2) return { text: `Nümunə: ${learnerTurn.samples[0]}`, lit: true };
  if (level === 1) return { text: learnerTurn.hint };
  return { text: 'Basılı saxla və danış' };
}

/** The scene: the place, the stranger standing on the left, the column on the right — the role card, the speech bubble of
 *  whoever speaks now, and the grey mark of the last turn. At the end the partner's words open (S3_07). */
export function S3Stage({ t, playing, rate, onRate, recording, small, keyboard }: { t: S3Controller; playing: boolean; rate: number; onRate: () => void; recording: boolean;
  /** A result panel is up: only the name stays on the card; the scene takes the room above the panel (the lesson's fitting,
   *  owner rule 25, 18 Dec 2026 — no longer fixed at its smallest). */ small: boolean; keyboard: boolean }) {
  const art = useArtFit();
  const { st, aux, task } = t;
  const role = resolveNames(task.dialogue.role); // S3.temir / S3.baslat name a character ({B})
  // Its full height shrinks with the other pictures (the lesson's fitting, as TableFace); fixed at its smallest with the
  // keyboard up, and then out of the fitting.
  const report = useContext(ArtReport); const rid = useId();
  const fixed = keyboard;
  useEffect(() => () => report?.(rid, 0), [report, rid]);
  useEffect(() => { if (fixed) report?.(rid, 0); }, [fixed, report, rid]);
  const [w, setW] = useState(0);
  const h = fixed ? SCENE_MIN : Math.max(SCENE_MIN, Math.round(SCENE_H * Math.max(1, w / SCENE_W) * art));
  // The window left of the column; the pose's height from its width (or the room above the table), the table below it.
  const figW = w > 0 ? Math.max(FIG_W, w - COL_W - FIG_LEFT - COL_GAP) : FIG_W;
  const ph = Math.round(Math.min(figW / TABLE_RATIO, h - FIG_TOP - Math.max(18, h * TABLE_MIN) + 1));
  const tableTop = h - FIG_TOP - ph + 1;
  const turn = t.learnerTurn;
  const lit = Boolean(turn?.reasonLit);
  const speaking = st.phase === 'partner' && Boolean(st.line);
  // Bubble rules (S3_plan “Balon yalnız danışan olanda”): the partner's bubble while they speak, and on a turn right after
  // their line (to hear it again or slower, its words still closed); “Danışırsan…” while the learner talks.
  const heardBefore = st.phase === 'learner' && aux.lastStep === st.step - 1 && aux.lines.length > 0;
  const reveal = st.revealText || (speaking && st.step === st.spec.turns.length - 1);
  const note = aux.note && !reveal ? aux.note.kind === 'unverified' ? 'yoxlanmadı · davam edir' : aux.note.kind === 'practice' ? 'Bir də de · bu, məşqdir' : 'keçildi · davam edir' : '';
  return <View style={[s.scene, { height: h }]} onLayout={e => { setW(e.nativeEvent.layout.width); if (!fixed) report?.(rid, e.nativeEvent.layout.height / Math.max(art, 0.01)); }}>
    <Image source={t.place} style={StyleSheet.absoluteFill} contentFit="cover" accessible={false} />
    <View style={StyleSheet.absoluteFill} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {t.who ? <Seat art={t.who === 'G' ? 'ilora' : 'lamir'} voice={t.who === 'G' ? 'girl' : 'boy'} line={aux.mouth || (st.line?.text ?? aux.lines[aux.lines.length - 1] ?? '')} playing={playing && Boolean(aux.mouth)}
          smile={st.done && st.outcome !== 'wrong'} left={Math.round(FIG_LEFT + figW / 2 - (ph * TABLE_RATIO) / 2)} top={FIG_TOP} w={Math.round(ph * TABLE_RATIO)} h={ph} breathDelay={0} />
        : <StrangerPose art={t.art} text={aux.mouth || (st.line?.text ?? aux.lines[aux.lines.length - 1] ?? '')} playing={playing && Boolean(aux.mouth)} height={ph} left={FIG_LEFT + figW / 2} top={FIG_TOP} listening={recording && st.phase === 'learner'} />}
      {w > 0 ? <TableFront w={w} table={tableUnder(w, tableTop, FIG_LEFT + figW / 2 + (HANDS_X[0] - 0.5) * ph * TABLE_RATIO, FIG_LEFT + figW / 2 + (HANDS_X[1] - 0.5) * ph * TABLE_RATIO)} /> : null}
    </View>
    <View style={[s.col, { left: FIG_LEFT + figW + COL_GAP }]}>
      <View style={s.card} accessibilityLabel={small || reveal ? role.name : `${role.name}. ${role.mood}. ${role.reason}`}>
        <Text style={s.cardName}>{role.name}</Text>
        {small || reveal ? null : <View style={s.cardRule}>
          <Text style={s.cardLine}>{role.mood}</Text>
          <Text style={[s.cardLine, lit && st.phase === 'learner' && s.cardLit]}>{role.reason}</Text>
        </View>}
      </View>
      {small ? null : reveal ? aux.lines.map((line, i) => <View key={i} style={[s.bubble, s.bubbleRow, speaking && i === aux.lines.length - 1 && s.bubbleNow]}>
          <Text style={s.bubbleText}>{line}</Text>
          <Capsule small iconOnly icon="play" label={`Dinlə: ${line}`} onPress={() => t.replayLine(line)} />
        </View>)
        : recording && st.phase === 'learner' ? <View style={[s.bubble, s.mine]}><Text style={s.mineText}>Danışırsan…</Text></View>
        : speaking || heardBefore ? <View style={[s.bubble, speaking && s.bubbleNow]}>
          <View style={s.bubbleRow}>
            <View style={{ flex: 1 }} />
            <AudioBar playing={playing && speaking} onPlay={() => t.replay()} rate={rate} onRate={onRate} />
          </View>
          <Text style={s.lock}>mətn sonda açılır</Text>
        </View> : null}
      {note ? <View style={s.note}><Text style={s.noteText}>{note}</Text></View> : null}
    </View>
  </View>;
}

/** The turn strip: the partner's lines and the learner's turns as nodes (S3_plan “Növbə zolağı”). */
function Track({ t }: { t: S3Controller }) {
  const { st, task } = t;
  const steps = task.dialogue.steps.map((x, i) => ({ x, i })).filter(({ x }) => !(x.kind === 'partner' && x.onlyBranch));
  const nodes: ReactNode[] = [];
  steps.forEach(({ x, i }, n) => {
    const prev = steps[n - 1]?.x;
    const done = st.done || i < st.step, now = !st.done && i === st.step;
    if (n > 0) nodes.push(prev?.kind === 'learner' && x.kind === 'learner' ? <View key={`s${i}`} style={s.sep} /> : <View key={`l${i}`} style={[s.link, done || now ? s.linkDone : null]} />);
    if (x.kind === 'partner') nodes.push(<View key={i} style={[s.node, !done && !now && s.nodeTodo, now && s.nodeNow]}>{t.who ? <Avatar who={t.who} size={32} /> : <Avatar who="other" size={32} face={t.art} label={task.dialogue.role.name} />}</View>);
    else {
      const out = st.turns[x.id]?.outcome;
      const badge = !done || !out ? null : out === 'correct' || out === 'partial' ? 'ok' : out === 'wrong' ? 'no' : 'un';
      nodes.push(<View key={i} style={[s.node, !done && !now && s.nodeTodo, now && s.nodeNow, now && s.nodeMic]}>
        <Icon name="mic" size={16} color={now ? '#fff' : d.purple} />
        {badge ? <View style={[s.badge, badge === 'ok' ? s.badgeOk : badge === 'no' ? s.badgeNo : s.badgeUn]}>
          {badge === 'ok' ? <Icon name="check" size={10} color="#fff" stroke={3} /> : badge === 'no' ? <Icon name="close" size={9} color="#fff" stroke={3} /> : <View style={s.dash} />}
        </View> : null}
      </View>);
    }
  });
  return <View style={s.track} accessibilityLabel={`Növbə ${t.turnNo}/${t.turnCount}`}>{nodes}</View>;
}

/** The turn panel at the bottom (S3_plan “Növbə paneli”): the strip, then Yaz · the turn in words + “Növbə x/2” · the
 *  small mic (60 pt; locked while the partner speaks). */
export function S3Dock({ t, playing, suspended, onBusy, recording }: { t: S3Controller; playing: boolean; suspended: boolean; onBusy: (busy: boolean) => void; recording: boolean }) {
  const [micMsg, setMicMsg] = useState('');
  const { st, aux, learnerTurn } = t;
  const open = st.phase === 'learner' && !playing;
  const line = panelLine(t, recording, micMsg);
  const parts = learnerTurn && aux.held.length ? situationPartsOf(t, learnerTurn) : null;
  return <View style={s.dock}>
    <Track t={t} />
    <View style={[s.panel, open && s.panelOn]}>
      <Capsule iconOnly icon="edit" label="Yaz" accessibilityLabel="Yazaraq cavab ver" disabled={!open} onPress={() => t.setAux({ typing: true, text: '', msg: '' })} />
      <View style={s.label} accessibilityLiveRegion="polite">
        {parts && !aux.msg ? parts.map(p => <Text key={p.text} style={[s.partLine, { color: p.done ? d.greenText : d.orangeText }]}>{p.done ? '✓ ' : '○ '}{p.text}</Text>)
          : line.text ? <Text style={[s.labelText, line.muted && s.labelMuted, line.lit && s.labelLit]}>{line.text}</Text> : null}
        <Text style={s.turnText}>{st.turnPractice ? 'Məşq · ' : ''}Növbə {Math.max(1, t.turnNo)}/{t.turnCount}</Text>
      </View>
      <HoldToTalk small onMessage={setMicMsg} onFinal={t.onFinal} onRecording={t.onRecording} onBusyChange={onBusy} suspended={suspended} disabled={!open} />
    </View>
  </View>;
}
function situationPartsOf(t: S3Controller, turn: DialogueTurnData) {
  return (turn.parts ?? []).length ? situationParts({ ...t.task, situation: { who: '', samples: turn.samples, parts: turn.parts ?? [] } }, t.aux.held.join(' ')) : null;
}

const s = StyleSheet.create({
  scene: { alignSelf: 'stretch', borderRadius: 22, overflow: 'hidden', backgroundColor: d.purpleSoft },
  // No see-through column behind the cards (owner, 18 Dec 2026: it ran from the role card down over the table); each card keeps its own background.
  col: { position: 'absolute', right: 4, top: 6, bottom: 6, padding: 4, gap: 8 },
  card: { paddingHorizontal: 8, paddingVertical: 5, borderRadius: 14, backgroundColor: tk.card },
  cardName: { fontSize: 16, lineHeight: 20, color: d.title, ...font.extrabold },
  cardRule: { borderTopWidth: 1, borderTopColor: d.purpleSoft, paddingTop: 4, marginTop: 2 },
  cardLine: { fontSize: 15, lineHeight: 21, color: d.ink, ...font.semibold, alignSelf: 'flex-start', paddingHorizontal: 2, borderRadius: 6 },
  cardLit: { backgroundColor: d.orangeSoft, color: d.orangeText },
  bubble: { backgroundColor: d.surface, borderRadius: 18, padding: 8, gap: 4 },
  bubbleNow: { borderWidth: 2, borderColor: tk.ring, padding: 6 },
  bubbleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  bubbleText: { flex: 1, fontSize: 15, lineHeight: 20, color: d.ink, ...font.extrabold },
  lock: { fontSize: 13, lineHeight: 18, color: d.inkSoft, ...font.bold },
  mine: { alignSelf: 'flex-end', backgroundColor: d.purpleTint, borderWidth: 1.5, borderColor: d.violetLight },
  mineText: { fontSize: 15, lineHeight: 20, color: d.purple, ...font.extrabold },
  note: { marginTop: 'auto', alignSelf: 'center', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3, backgroundColor: tk.card, borderWidth: 1, borderColor: d.border },
  noteText: { fontSize: 13, lineHeight: 18, color: d.inkSoft, ...font.extrabold, textAlign: 'center' },
  dock: { gap: 6 },
  track: { height: 40, borderRadius: 999, backgroundColor: d.bg, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  node: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: d.purpleSoft },
  nodeTodo: { opacity: 0.4 },
  nodeNow: { borderWidth: 3, borderColor: d.violetLight },
  nodeMic: { backgroundColor: d.purple },
  link: { width: 12, height: 2, backgroundColor: d.border },
  linkDone: { backgroundColor: d.lavenderMist },
  sep: { width: 1, height: 24, backgroundColor: d.borderStrong, marginHorizontal: 8 },
  badge: { position: 'absolute', right: -4, bottom: -4, width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  badgeOk: { backgroundColor: d.green }, badgeNo: { backgroundColor: d.red }, badgeUn: { backgroundColor: d.purpleDisabledText },
  dash: { width: 6, height: 2, borderRadius: 1, backgroundColor: '#fff' },
  panel: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 6, paddingRight: 6, paddingLeft: 8, borderRadius: 999, backgroundColor: d.purpleTint, borderWidth: 1.5, borderColor: d.purpleSoft },
  panelOn: { backgroundColor: d.surface, borderColor: tk.ring },
  label: { flex: 1, minWidth: 0 },
  labelText: { fontSize: 16, lineHeight: 21, color: d.title, ...font.extrabold },
  labelMuted: { color: d.purpleDisabledText },
  labelLit: { color: d.purple },
  partLine: { fontSize: 15, lineHeight: 20, ...font.extrabold },
  turnText: { fontSize: 13, lineHeight: 18, color: d.lavenderText, ...font.bold },
  selfBox: { alignSelf: 'stretch', borderRadius: 16, borderWidth: 1, borderColor: d.border, backgroundColor: d.surface, paddingHorizontal: 10 },
  selfRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 4 },
  selfHair: { borderTopWidth: 1, borderTopColor: d.border },
  selfLabel: { flex: 1, fontSize: 15, lineHeight: 20, color: d.slate, ...font.semibold },
});

/** The talk's one result panel, at the end (S3_08, S3_12–S3_14). The first run's result is already stored (onDone); a
 *  restart is practice: its panels are the shared neutral practice look and store nothing. */
export function S3Result({ t, why, onSay, playTake, onNext, onRule, onExplain, onReport, collapsed, onCollapse, onExpand }: {
  t: S3Controller; why?: string; onSay: (text: string) => void; playTake: (uri: string) => void; onNext: () => void;
  onRule?: () => void; onExplain?: () => void; onReport: () => void; collapsed: boolean; onCollapse: () => void; onExpand: () => void;
}) {
  const { st, aux, task } = t;
  // A turn left out (S3.temir skipOn: already answered) is not in the result.
  const turns = task.dialogue.steps.filter((x): x is { kind: 'learner' } & DialogueTurnData => x.kind === 'learner' && st.turns[x.id]?.graded !== false);
  const outOf = (id: string) => st.turns[id]?.outcome;
  const good = (id: string) => outOf(id) === 'correct' || outOf(id) === 'partial';
  // To hear again: the learner's own right sentence, else the turn's example (narrator).
  const listen = turns.map(x => good(x.id) && aux.said[x.id] ? aux.said[x.id] : x.samples[0]);
  const panel = { onReport, collapsed, onCollapse, onExpand };
  const outcome = st.outcome;
  const selfRows = <View style={s.selfBox}>{turns.map((x, i) => <View key={x.id} style={[s.selfRow, i > 0 && s.selfHair]}>
    <Text style={s.selfLabel}>Növbə {i + 1}</Text>
    {t.takes[x.id] ? <Capsule small icon="play" label="Sən" accessibilityLabel={`Növbə ${i + 1}: öz səsini dinlə`} onPress={() => playTake(t.takes[x.id])} /> : null}
    <Capsule small icon="play" label="Nümunə" accessibilityLabel={`Növbə ${i + 1}: nümunəni dinlə`} onPress={() => onSay(x.samples[0])} />
  </View>)}</View>;
  // A skipped first run moves on at once (DesignLesson onDone): no panel flashes before it.
  if (!st.practice && outcome === 'skipped') return null;
  // No practice run in an exam or skill check (the reducer ignores it): no restart button there.
  const canRestart = !st.exam;
  if (st.practice) {
    if (outcome === 'correct' || outcome === 'assisted' || outcome === 'partial')
      return <ResultPanel tone="neutral" title="Bu dəfə düzdür!" short={PRACTICE_NOTE} listen={listen} onSay={onSay} onContinue={onNext} {...panel} />;
    if (outcome === 'unverified') return <ResultPanel tone="neutral" title="Yoxlanmadı" short={PRACTICE_NOTE} actions={selfRows} onContinue={onNext} {...panel} />;
    return <ResultPanel tone="neutral" title="Belə deyə bilərsən" short={PRACTICE_NOTE} answersLabel="NÜMUNƏ" answers={turns.map(x => x.samples[0]).join(' / ')} onSay={onSay} onContinue={onNext} {...panel} />;
  }
  if (outcome === 'unverified') return <ResultPanel tone="neutral" title="Yoxlanmadı" short="Səsin yazıldı, amma bu cihazda yoxlanmadı. Yenidən danışa və ya yoxlanmadan davam edə bilərsən."
    actions={<>{selfRows}{canRestart ? <Capsule small icon="retry" label="Yenidən cəhd et" onPress={t.restart} /> : null}</>} onContinue={onNext} continueLabel="Davam et" {...panel} />;
  if (outcome === 'wrong') {
    const wrongId = turns.find(x => outOf(x.id) === 'wrong')?.id;
    const parts: ResultPart[] = turns.map((x, i) => ({ label: `Növbə ${i + 1}`, ok: good(x.id), mine: aux.said[x.id] || undefined, answer: x.samples[0] }));
    return <ResultPanel tone="wrong" title="Bir daha baxaq" short={(wrongId && aux.graded[wrongId]?.short) || undefined} parts={parts} onSay={onSay} onRule={onRule} onExplain={onExplain}
      {...(canRestart ? { onContinue: t.restart, continueLabel: 'Yenidən cəhd et', actions: <Capsule small label="Davam et" onPress={onNext} /> } : { onContinue: onNext })} {...panel} />;
  }
  if (outcome === 'partial') {
    const id = turns.find(x => outOf(x.id) === 'partial')?.id;
    return <ResultPanel tone="partial" title="Fikrin aydındır!" short="Kiçik bir düzəliş edək." fix={id ? aux.graded[id]?.fix : undefined} onSay={onSay} onContinue={onNext} {...panel} />;
  }
  const writtenNote = st.written ? (turns.every(x => st.turns[x.id]?.written) ? 'Cavabları yazdın — tapşırıq yazı kimi sayıldı.' : 'Bir növbə yazılı oldu — tapşırıq yazı kimi sayıldı.') : '';
  return <ResultPanel tone="correct" title={outcome === 'assisted' ? 'Düzgündür' : 'Əla!'} short={[why, writtenNote].filter(Boolean).join('\n')} assisted={outcome === 'assisted'}
    listen={listen} onSay={onSay} onContinue={onNext} {...panel} />;
}
