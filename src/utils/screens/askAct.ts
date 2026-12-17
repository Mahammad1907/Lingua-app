// V2 screen S2 · “Soruş və et” (pilot u6d2_c07; docs/ekran-v2/vizual/v3/S2_plan.md (b), (c), (g); QERARLAR.md).
// A pure reducer: no audio, no store, no haptics. The screen grades the question itself and sends the verdict here.
// Phases: intro → ask → answer → act → check → done.
//   ask:    correct / partial → green strip (askOk), the result is stored ONCE (shouldStore), partner answers.
//           wrong / unknown   → the partner says “Sorry?” (partnerLine 'repair'), the learner stays in ask.
//           Unknown / unverified speech is never correct. “İndi danışa bilmirəm” switches to writing (mode 'written'),
//           never a skip: this card is required and has no skip action at all.
//   answer: the partner speaks (“No, I don't.”), the mic is locked; partnerEnd (also on an audio error) → act.
//   act:    the right choice → check, the partner says “Oh, thanks!”, partnerEnd → done.
//           A wrong choice is practice only (actPractice: grey “Bir də dinlə”, a local note): nothing is stored, no XP,
//           no heart, no haptic, the question's result stays as it was; retryAct → act, replay → hear the answer again.
// Every action carries `seq` = state.seq; a stale action (an old timer, a late audio callback) is ignored.

export type AskActPhase = 'intro' | 'ask' | 'answer' | 'act' | 'check' | 'done';
export type AskStatus = 'correct' | 'partial' | 'wrong' | 'unknown';
/** What the partner is saying now: the answer (“No, I don't.”), the repair (“Sorry?”) or the thanks (“Oh, thanks!”). */
export type PartnerLine = 'answer' | 'repair' | 'thanks' | null;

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
export interface AskResult { correct: true; written: boolean; assisted: boolean; partial: boolean }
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
  readonly askOk: boolean;
  /** The question's result — set once, never changed afterwards (the act cannot touch it). */
  readonly askResult: AskResult | null;
  /** True from the moment the question's result exists; shouldStore fires on that single transition. */
  readonly stored: boolean;
  readonly helped: boolean;
  readonly selfListened: boolean;
  readonly choice: string | null;
  readonly actOk: boolean;
  readonly actPractice: boolean;
}

export type AskActAction =
  | { type: 'start'; seq: number }
  | { type: 'ask'; seq: number; status: AskStatus; written: boolean; afterSelfListen?: boolean }
  | { type: 'selfListen'; seq: number }
  | { type: 'help'; seq: number }
  | { type: 'cantSpeak'; seq: number }
  | { type: 'partnerEnd'; seq: number }
  | { type: 'act'; seq: number; choice: string }
  | { type: 'retryAct'; seq: number }
  | { type: 'replay'; seq: number };

const lock = (s: Omit<AskActState, 'micLocked'>): AskActState => ({ ...s, micLocked: s.phase !== 'ask' || s.partnerSpeaking });

export function initAskAct(spec: AskActSpec, opts: AskActOptions = {}): AskActState {
  if (!spec.choices.includes(spec.rightChoice)) throw new Error(`askAct ${spec.taskId}: rightChoice is not among choices`);
  return lock({ taskId: spec.taskId, choices: [...spec.choices], rightChoice: spec.rightChoice, phase: 'intro', seq: 0,
    mode: opts.mode ?? 'spoken', partnerLine: null, partnerSpeaking: false, askOk: false, askResult: null, stored: false,
    helped: false, selfListened: false, choice: null, actOk: false, actPractice: false });
}

/** Returns the same object for an action that does not apply (stale seq, wrong phase, unknown type). */
export function askActReducer(state: AskActState, action: AskActAction): AskActState {
  if (!action || action.seq !== state.seq) return state;
  const next = (patch: Partial<AskActState>) => lock({ ...state, ...patch, seq: state.seq + 1 });
  switch (action.type) {
    case 'start':
      return state.phase === 'intro' ? next({ phase: 'ask' }) : state;
    case 'cantSpeak':
      // Never a skip: the same question, now written. Allowed before and during ask (not while the mic is recording —
      // the screen disables the button then).
      return state.phase === 'intro' || state.phase === 'ask' ? next({ phase: 'ask', mode: 'written' }) : state;
    case 'help':
      return state.phase === 'ask' && !state.helped ? next({ helped: true }) : state;
    case 'selfListen':
      return state.phase === 'ask' && !state.selfListened ? next({ selfListened: true }) : state;
    case 'ask': {
      if (state.phase !== 'ask' || state.stored) return state;
      // “Yaz” is always offered next to the mic; in written mode there is no mic, so a spoken question cannot arrive.
      if (!action.written && state.mode === 'written') return state;
      // Speaking is blocked while the partner talks; a written question can be sent (the partner's line is not the mic).
      if (!action.written && state.partnerSpeaking) return state;
      if (action.status !== 'correct' && action.status !== 'partial') {
        return next({ partnerLine: 'repair', partnerSpeaking: true });
      }
      const written = action.written;
      const assisted = state.helped || (written && (Boolean(action.afterSelfListen) || state.selfListened));
      return next({ phase: 'answer', askOk: true, stored: true, partnerLine: 'answer', partnerSpeaking: true,
        askResult: { correct: true, written, assisted, partial: action.status === 'partial' } });
    }
    case 'partnerEnd': {
      // The end of the partner's audio — or an audio error, which counts as the end (not the learner's mistake).
      if (!state.partnerSpeaking) return state;
      if (state.phase === 'answer') return next({ phase: 'act', partnerSpeaking: false });
      if (state.phase === 'check' && state.actOk) return next({ phase: 'done', partnerSpeaking: false });
      return next({ partnerSpeaking: false });
    }
    case 'act': {
      if (state.phase !== 'act' || state.partnerSpeaking || !state.choices.includes(action.choice)) return state;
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

/** The question's result for the store, or null while there is none (unknown / wrong / not asked yet: nothing to store).
 *  The act never changes it. */
export function taskRecord(state: AskActState): AskResult | null {
  return state.askResult ? { ...state.askResult } : null;
}
