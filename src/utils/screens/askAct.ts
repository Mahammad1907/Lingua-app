// V2 screen S2 · “Soruş və et” (pilot u6d2_c07; docs/ekran-v2/vizual/v3/S2_plan.md (b), (c), (g); QERARLAR.md;
// owner's decisions 18 Dec 2026, SAHIB_QERARLARI_18DEK.md §5 — each guarantee is its own test in check-screen-askact).
// A pure reducer: no audio, no store, no haptics. The screen grades the question itself and sends the verdict here.
// Phases: intro → ask → answer → act → check → done.
//   ask:    the FIRST graded question decides the task's result, stored ONCE (shouldStore), as on every V2 screen
//           (the first verdict stays, S1 / T10):
//             correct / partial → green strip (askOk), the result is stored, the partner answers.
//             wrong (a checked, wrong question) → the result is stored as wrong (the wrong panel: “Yenidən cəhd et”
//               asks again as practice, “Davam et” lets the partner answer); the partner says “Sorry?”.
//           A later question never writes again: right after a wrong one it only moves the scene on (practice).
//           unknown (speech that could not be checked) → never graded: no result, the partner says “Sorry?”.
//           A technical error (the mic failed, no permission) is not the learner's question at all: no result, no
//           “Sorry?”, only a notice (`tech`).
//           “İndi danışa bilmirəm” switches to writing (mode 'written'), never a skip: this card is required.
//   answer: the partner speaks (“No, I don't.”), the mic is locked. partnerEnd (heard to the end) → act.
//           partnerFail (the partner's audio failed) → act too, but the learner has NOT heard the answer: the act is
//           locked until they hear it (replay) or open its words (showAnswer — the technical alternative).
//   act:    the right choice → check, the partner says “Oh, thanks!”, partnerEnd / partnerFail → done.
//           A wrong choice is practice only (actPractice: grey “Bir də dinlə”, a local note): nothing is stored, no XP,
//           no heart, no haptic, the question's result stays as it was; retryAct → act, replay → hear the answer again.
// Every action carries `seq` = state.seq; a stale action (an old timer, a late audio callback) is ignored.

export type AskActPhase = 'intro' | 'ask' | 'answer' | 'act' | 'check' | 'done';
export type AskStatus = 'correct' | 'partial' | 'wrong' | 'unknown';
/** What the partner is saying now: the answer (“No, I don't.”), the repair (“Sorry?”) or the thanks (“Oh, thanks!”). */
export type PartnerLine = 'answer' | 'repair' | 'thanks' | null;
/** The last thing that happened to the question, for the screen's line: a checked wrong one, speech that could not be
 *  checked, or a technical error (never the learner's mistake). */
export type AskNotice = 'wrong' | 'unknown' | 'tech' | null;

export interface AskActSpec {
  taskId: string;
  /** The act choices (items / actions on the table) and the one that fits the partner's answer. */
  choices: readonly string[];
  rightChoice: string;
}
export interface AskActOptions {
  /** 'written' when the device cannot record (or the learner chose to write before starting). */
  mode?: 'spoken' | 'written';
}
/** The task's one result: the first graded question. `correct` false = a checked wrong question (a mistake, as on S1). */
export interface AskResult { correct: boolean; written: boolean; assisted: boolean; partial: boolean }
export interface AskActState {
  readonly taskId: string;
  readonly choices: readonly string[];
  readonly rightChoice: string;
  readonly phase: AskActPhase;
  readonly seq: number;
  readonly mode: 'spoken' | 'written';
  readonly partnerLine: PartnerLine;
  readonly partnerSpeaking: boolean;
  /** The mic is usable only in ask while the partner is silent. */
  readonly micLocked: boolean;
  /** A question was accepted (right or partial) — on the first try or as practice after a wrong one. */
  readonly askOk: boolean;
  /** The question's result — set once, never changed afterwards (practice and the act cannot touch it). */
  readonly askResult: AskResult | null;
  /** True from the moment the question's result exists; shouldStore fires on that single transition. */
  readonly stored: boolean;
  /** The wrong panel is up (after the stored wrong question): “Yenidən cəhd et” (retryAsk) or “Davam et” (continue). */
  readonly wrongPanel: boolean;
  readonly notice: AskNotice;
  /** Kömək's first step, the hint (never the English question): ordinary help, the result stays independent — as on
   *  the old card (no hintAssists) and on S3. */
  readonly helped: boolean;
  /** Kömək's second step, the example question (Nümunə): the result is Köməklə. */
  readonly sampled: boolean;
  readonly selfListened: boolean;
  /** The partner's answer was heard to the end at least once (partnerEnd on the answer). */
  readonly answerHeard: boolean;
  /** The answer's audio failed (partnerFail): ▶ again and “Mətni göstər” are offered. */
  readonly answerFailed: boolean;
  /** The answer's words are shown (technical alternative). */
  readonly answerShown: boolean;
  readonly choice: string | null;
  readonly actOk: boolean;
  readonly actPractice: boolean;
}

export type AskActAction =
  | { type: 'start'; seq: number }
  | { type: 'ask'; seq: number; status: AskStatus; written: boolean; afterSelfListen?: boolean }
  | { type: 'tech'; seq: number }
  | { type: 'selfListen'; seq: number }
  | { type: 'help'; seq: number }
  | { type: 'sample'; seq: number }
  | { type: 'cantSpeak'; seq: number }
  | { type: 'retryAsk'; seq: number }
  | { type: 'continue'; seq: number }
  | { type: 'partnerEnd'; seq: number }
  | { type: 'partnerFail'; seq: number }
  | { type: 'showAnswer'; seq: number }
  | { type: 'act'; seq: number; choice: string }
  | { type: 'retryAct'; seq: number }
  | { type: 'replay'; seq: number };

const lock = (s: Omit<AskActState, 'micLocked'>): AskActState => ({ ...s, micLocked: s.phase !== 'ask' || s.partnerSpeaking || s.wrongPanel });

export function initAskAct(spec: AskActSpec, opts: AskActOptions = {}): AskActState {
  if (!spec.choices.includes(spec.rightChoice)) throw new Error(`askAct ${spec.taskId}: rightChoice is not among choices`);
  return lock({ taskId: spec.taskId, choices: [...spec.choices], rightChoice: spec.rightChoice, phase: 'intro', seq: 0,
    mode: opts.mode ?? 'spoken', partnerLine: null, partnerSpeaking: false, askOk: false, askResult: null, stored: false,
    wrongPanel: false, notice: null, helped: false, sampled: false, selfListened: false, answerHeard: false, answerFailed: false, answerShown: false,
    choice: null, actOk: false, actPractice: false });
}

/** The act is open only when the learner could know the answer: heard to the end, or its words shown. */
export const canAct = (s: AskActState) => s.phase === 'act' && !s.partnerSpeaking && (s.answerHeard || s.answerShown);

/** Returns the same object for an action that does not apply (stale seq, wrong phase, unknown type). */
export function askActReducer(state: AskActState, action: AskActAction): AskActState {
  if (!action || action.seq !== state.seq) return state;
  const next = (patch: Partial<AskActState>) => lock({ ...state, ...patch, seq: state.seq + 1 });
  const toAnswer = { phase: 'answer' as const, partnerLine: 'answer' as const, partnerSpeaking: true, wrongPanel: false, notice: null };
  switch (action.type) {
    case 'start':
      return state.phase === 'intro' ? next({ phase: 'ask' }) : state;
    case 'cantSpeak':
      // Never a skip: the same question, now written. Allowed before and during ask (not while the mic is recording —
      // the screen disables the button then).
      return state.phase === 'intro' || state.phase === 'ask' ? next({ phase: 'ask', mode: 'written' }) : state;
    case 'help':
      return state.phase === 'ask' && !state.helped ? next({ helped: true }) : state;
    case 'sample':
      return state.phase === 'ask' && !state.sampled ? next({ helped: true, sampled: true }) : state;
    case 'selfListen':
      return state.phase === 'ask' && !state.selfListened ? next({ selfListened: true }) : state;
    case 'tech':
      // The mic failed (no permission, the recording broke): not a question, not a mistake, no “Sorry?”.
      return state.phase === 'ask' ? next({ notice: 'tech' }) : state;
    case 'ask': {
      if (state.phase !== 'ask' || state.wrongPanel) return state;
      // “Yaz” is always offered next to the mic; in written mode there is no mic, so a spoken question cannot arrive.
      if (!action.written && state.mode === 'written') return state;
      // Speaking is blocked while the partner talks; a written question can be sent (the partner's line is not the mic).
      if (!action.written && state.partnerSpeaking) return state;
      const written = action.written;
      const assisted = state.sampled || (written && (Boolean(action.afterSelfListen) || state.selfListened));
      if (action.status === 'unknown') return next({ partnerLine: 'repair', partnerSpeaking: true, notice: 'unknown' });
      if (action.status === 'wrong') {
        // The first graded question is the result: a wrong one is kept (stored once), a later wrong one is practice.
        if (state.stored) return next({ partnerLine: 'repair', partnerSpeaking: true, notice: 'wrong' });
        return next({ partnerLine: 'repair', partnerSpeaking: true, notice: 'wrong', wrongPanel: true, stored: true,
          askResult: { correct: false, written, assisted, partial: false } });
      }
      // Right or partial. After a stored result (a wrong one) nothing is written again: the scene just goes on.
      if (state.stored) return next({ ...toAnswer, askOk: true });
      return next({ ...toAnswer, askOk: true, stored: true, askResult: { correct: true, written, assisted, partial: action.status === 'partial' } });
    }
    case 'retryAsk':
      // “Yenidən cəhd et” on the wrong panel: ask again — practice, the stored wrong stays.
      return state.phase === 'ask' && state.wrongPanel ? next({ wrongPanel: false }) : state;
    case 'continue':
      // “Davam et” on the wrong panel: the result is already stored (wrong); the partner answers, the act is practice.
      return state.phase === 'ask' && state.wrongPanel && state.askResult ? next({ ...toAnswer }) : state;
    case 'partnerEnd':
    case 'partnerFail': {
      // The end of the partner's audio: heard to the end (partnerEnd) or failed (partnerFail — never the learner's mistake).
      if (!state.partnerSpeaking) return state;
      const heard = action.type === 'partnerEnd';
      if (state.partnerLine === 'answer') {
        const patch = { partnerSpeaking: false, answerHeard: state.answerHeard || heard, answerFailed: !heard && !state.answerHeard };
        return next(state.phase === 'answer' ? { ...patch, phase: 'act' } : patch);
      }
      if (state.phase === 'check' && state.actOk) return next({ phase: 'done', partnerSpeaking: false });
      return next({ partnerSpeaking: false });
    }
    case 'showAnswer':
      // “Mətni göstər” — the technical alternative when the answer's audio failed (the act is not graded).
      return (state.phase === 'act' || state.phase === 'check' && state.actPractice) && state.answerFailed && !state.answerShown
        ? next({ answerShown: true }) : state;
    case 'act': {
      if (!canAct(state) || !state.choices.includes(action.choice)) return state;
      if (action.choice === state.rightChoice) {
        return next({ phase: 'check', choice: action.choice, actOk: true, actPractice: false, partnerLine: 'thanks', partnerSpeaking: true });
      }
      return next({ phase: 'check', choice: action.choice, actOk: false, actPractice: true, partnerLine: null, partnerSpeaking: false });
    }
    case 'retryAct':
      return state.phase === 'check' && state.actPractice && !state.partnerSpeaking
        ? next({ phase: 'act', choice: null, actPractice: false }) : state;
    case 'replay':
      // “Bir də dinlə” / ▶ on the partner's bubble: the answer plays again; nothing is graded.
      return (state.phase === 'act' || state.phase === 'check' && state.actPractice) && !state.partnerSpeaking
        ? next({ partnerLine: 'answer', partnerSpeaking: true }) : state;
    default:
      return state;
  }
}

/** True exactly once per card: on the transition that creates the question's result. The screen calls recordTask then. */
export function shouldStore(prev: AskActState, next: AskActState): boolean {
  return !prev.stored && next.stored && next.askResult !== null;
}

/** The question's result for the store, or null while there is none (unknown / technical / not asked yet: nothing to
 *  store). Practice and the act never change it. */
export function taskRecord(state: AskActState): AskResult | null {
  return state.askResult ? { ...state.askResult } : null;
}

/** A partner line on the screen (S2Act): its token, when it was started, whether its sound was seen playing, whether
 *  its end (heard or failed) came back. speak() reports nothing for a line that a newer sound replaced or that
 *  stopAudio() cut (leaving the lesson, the screen losing focus, the learner's own take, “İndi danışa bilmirəm”). */
export interface LineWatch { token: number; at: number; sawPlaying: boolean; ended: boolean }
/** A line whose sound never started within this time (stopped before it began) is over too. */
export const LINE_START_LIMIT = 6000;
/** True when the line is over without its end — the screen then sends partnerFail, so the partner never “speaks”
 *  forever: the mic opens again, and ▶ / “Mətni göstər” are offered for the answer. */
export function lineCutOff(w: LineWatch | null, playing: boolean, now: number): boolean {
  if (!w || w.ended || playing) return false;
  return w.sawPlaying || now - w.at >= LINE_START_LIMIT;
}

/** What DesignLesson's store() gets for the question's result (S2Act onStore → store(id, correct, spoken, kind, partial)):
 *  a right, independent question has no error kind; a wrong or partial one keeps the first graded verdict's kind. */
export function storeArgs<K>(r: AskResult, kind: K | undefined) {
  return { correct: r.correct, spoken: !r.written, kind: r.correct && !r.partial ? undefined : kind, partial: r.partial, assisted: r.assisted, written: r.written };
}

/** The screen's “store once” guard: the result to store now, or null (none yet, or this card's already stored). */
export function resultToStore(storedFor: string, key: string, state: AskActState): AskResult | null {
  if (!state.stored || storedFor === key) return null;
  return taskRecord(state);
}
