// V2 screen "S3 · Mini dialoq" — pure reducer (no React). Plan: docs/ekran-v2/vizual/v3/S3_plan.md (b), (c).
// One dialogue = ONE result (T10). Partner lines lock the mic; the learner answers only at a learner turn, with the
// current `seq`. An audio error on a partner line is never the learner's mistake (it ends the line like partnerEnd).
// First wrong on a graded turn → only that turn repeats as practice (grey); a second wrong is a confirmed mistake and
// the dialogue still runs to the closing line. The result (and the partner texts) appear only once the closing ends.
// Tests: scripts/check-screen-dialogue.cjs.

/** `rate`: the speech rate the line is played at (speak(): 0.85 normal) — S3.temir's fast first line and slow repeat. */
export type SpeakerLine = { speaker: string; text: string; rate?: number };

/** A partner line. `branches` picks the text by the tag of the learner's previous answer; `text` is the default. */
/** `onlyBranch`: said only when a branch matches the last answer's tag, else the step is left out (d4_c12: “OK, thanks!”
 *  only after the learner asked back). */
export type PartnerStep = SpeakerLine & { kind: 'partner'; branches?: Record<string, string>; onlyBranch?: boolean };

/** A learner turn. `graded` defaults to true. `repair` = what the partner says before a practice repeat ("Sorry?"). */
export type LearnerStep = { kind: 'learner'; id: string; graded?: boolean; repair?: SpeakerLine;
  /** S3.temir: the turn is left out when the last answer had this tag (the learner already answered it); it is then not graded. */
  skipOn?: string };

export type DialogueStep = PartnerStep | LearnerStep;

/** Ordered steps; the last step must be a partner line (the fixed closing, e.g. "Bye!"). */
export type DialogueSpec = { turns: DialogueStep[] };

export type DialogueOptions = { exam?: boolean };

export type AnswerStatus = 'correct' | 'partial' | 'wrong';
export type TurnOutcome = AnswerStatus | 'unverified' | 'skipped';
export type DialogueResult = 'wrong' | 'unverified' | 'skipped' | 'assisted' | 'partial' | 'correct';
export type HintKind = 'firstWord' | 'sample' | 'ordinary';

export type TurnRecord = {
  id: string;
  graded: boolean;
  attempts: number;
  /** Set after the first wrong answer (non-exam, graded): the practice repeat was offered. */
  firstWrong: boolean;
  /** The learner took the practice repeat (makes the whole dialogue assisted). */
  retried: boolean;
  outcome: TurnOutcome | null;
  written: boolean;
  tag?: string;
};

/**
 * partner     — a partner line is playing (mic closed)
 * learner     — learner's turn (mic open)
 * retryOffer  — first wrong: grey "Bir də de · məşq" is shown, mic closed until retryTurn / continue
 * done        — the closing line has ended
 */
export type DialoguePhase = 'partner' | 'learner' | 'retryOffer' | 'done';

export type DialogueState = {
  spec: DialogueSpec;
  exam: boolean;
  /** Index into spec.turns. */
  step: number;
  phase: DialoguePhase;
  /** Bumped on every phase change; answers / partnerEnd carrying another seq are stale and ignored. */
  seq: number;
  /** The partner line now playing (branch or repair resolved), else null. */
  line: SpeakerLine | null;
  /** True while the partner says the repair line; partnerEnd then returns to the same learner turn. */
  repairing: boolean;
  micOpen: boolean;
  /** The current learner turn is a practice repeat (grey look). */
  turnPractice: boolean;
  /** Learner turns by id, in spec order. */
  turns: Record<string, TurnRecord>;
  /** First word or Nümunə used on any turn (T10: Köməklə). */
  helpUsed: boolean;
  /** Ordinary hint used — tracked separately, never makes the dialogue assisted. */
  hintUsed: boolean;
  /** Any turn answered in writing → the whole task counts as writing. */
  written: boolean;
  /** Tag of the last learner answer (chooses the next partner branch); undefined → default text. */
  lastTag?: string;
  done: boolean;
  /** Result of this run; null until done. */
  outcome: DialogueResult | null;
  /** Partner texts are shown only at the end. */
  revealText: boolean;
  /** Whole-dialogue practice run after a finished first run (restartPractice). */
  practice: boolean;
  /** Outcome of the first (stored) run; kept through practice runs. */
  firstOutcome: DialogueResult | null;
};

export type DialogueAction =
  | { type: 'partnerEnd'; seq?: number; reason?: 'ended' | 'error' | 'stopped' }
  | { type: 'answer'; seq: number; status: AnswerStatus; written: boolean; tag?: string }
  | { type: 'unverified'; seq: number; written?: boolean }
  | { type: 'hint'; kind: HintKind }
  | { type: 'replay' }
  | { type: 'retryTurn' }
  | { type: 'continue' }
  | { type: 'restartPractice' };

function freshTurns(spec: DialogueSpec): Record<string, TurnRecord> {
  const turns: Record<string, TurnRecord> = {};
  for (const s of spec.turns) {
    if (s.kind !== 'learner') continue;
    turns[s.id] = { id: s.id, graded: s.graded !== false, attempts: 0, firstWrong: false, retried: false, outcome: null, written: false };
  }
  return turns;
}

function partnerText(p: PartnerStep, tag: string | undefined): SpeakerLine {
  const text = tag !== undefined && p.branches && Object.prototype.hasOwnProperty.call(p.branches, tag) ? p.branches[tag] : p.text;
  return { speaker: p.speaker, text, ...(p.rate ? { rate: p.rate } : {}) };
}

/** Enter step `i` (or finish the dialogue when past the end). */
function enter(s: DialogueState, i: number): DialogueState {
  const seq = s.seq + 1;
  const base = { ...s, seq, step: i, repairing: false, turnPractice: false };
  if (i >= s.spec.turns.length) {
    const done = { ...base, phase: 'done' as const, line: null, micOpen: false, done: true, revealText: true };
    const outcome = finalResult(done);
    return { ...done, outcome, firstOutcome: s.practice ? s.firstOutcome : outcome };
  }
  const st = s.spec.turns[i];
  if (st.kind === 'partner' && st.onlyBranch && !(s.lastTag !== undefined && st.branches && Object.prototype.hasOwnProperty.call(st.branches, s.lastTag))) return enter(s, i + 1);
  if (st.kind === 'partner') return { ...base, phase: 'partner', line: partnerText(st, s.lastTag), micOpen: false };
  // A turn already answered earlier (its skipOn tag) is left out and does not count (S3.temir: the direct answer).
  if (st.skipOn && s.lastTag === st.skipOn) return enter(setTurn(s, st.id, { graded: false }), i + 1);
  return { ...base, phase: 'learner', line: null, micOpen: true };
}

export function validateDialogue(spec: DialogueSpec): string[] {
  const errors: string[] = [];
  const t = spec.turns;
  if (!t.length) errors.push('dialogue has no steps');
  else if (t[t.length - 1].kind !== 'partner' || (t[t.length - 1] as PartnerStep).onlyBranch) errors.push('the last step must be the partner closing line');
  const ids = new Set<string>();
  for (const s of t) {
    if (s.kind === 'learner') {
      if (ids.has(s.id)) errors.push(`duplicate learner turn id ${s.id}`);
      ids.add(s.id);
    } else if (!s.speaker || (!s.text && !s.onlyBranch)) errors.push('partner line needs speaker and text');
    else if (s.onlyBranch && !Object.keys(s.branches ?? {}).length) errors.push('an onlyBranch line needs branches');
  }
  if (!ids.size) errors.push('dialogue has no learner turn');
  const firstTurn = t.find(s => s.kind === 'learner') as LearnerStep | undefined;
  if (firstTurn?.skipOn) errors.push('the first learner turn cannot be skipped');
  return errors;
}

export function initDialogue(spec: DialogueSpec, opts: DialogueOptions = {}): DialogueState {
  const errors = validateDialogue(spec);
  if (errors.length) throw new Error(`dialogue: ${errors.join('; ')}`);
  const s0: DialogueState = {
    spec, exam: !!opts.exam, step: -1, phase: 'partner', seq: 0, line: null, repairing: false, micOpen: false,
    turnPractice: false, turns: freshTurns(spec), helpUsed: false, hintUsed: false, written: false, lastTag: undefined,
    done: false, outcome: null, revealText: false, practice: false, firstOutcome: null,
  };
  return enter(s0, 0);
}

/** T10 priority, highest first: wrong > unverified > skipped > assisted > partial > correct. */
export function aggregateResult(outcomes: readonly TurnOutcome[], assisted: boolean): DialogueResult {
  if (outcomes.includes('wrong')) return 'wrong';
  if (outcomes.includes('unverified')) return 'unverified';
  if (outcomes.includes('skipped')) return 'skipped';
  if (assisted) return 'assisted';
  if (outcomes.includes('partial')) return 'partial';
  return 'correct';
}

/** The one result of the whole dialogue (graded turns only). Unanswered turns count as skipped. */
export function finalResult(s: DialogueState): DialogueResult {
  const graded = Object.values(s.turns).filter((t) => t.graded);
  const assisted = s.helpUsed || graded.some((t) => t.retried);
  return aggregateResult(graded.map((t) => t.outcome ?? 'skipped'), assisted);
}

/** True exactly once: when the first (non-practice) run reaches its end. */
export function shouldStore(prev: DialogueState, next: DialogueState): boolean {
  return !prev.done && next.done && !next.practice;
}

function currentLearner(s: DialogueState): LearnerStep | null {
  const st = s.spec.turns[s.step];
  return st && st.kind === 'learner' ? st : null;
}

function setTurn(s: DialogueState, id: string, patch: Partial<TurnRecord>): DialogueState {
  return { ...s, turns: { ...s.turns, [id]: { ...s.turns[id], ...patch } } };
}

export function dialogueReducer(s: DialogueState, a: DialogueAction): DialogueState {
  switch (a.type) {
    case 'partnerEnd': {
      // Ended, stopped or failed to play: the line is over either way (an audio error is not the learner's mistake).
      if (s.phase !== 'partner' || (a.seq !== undefined && a.seq !== s.seq)) return s;
      if (s.repairing) return { ...s, seq: s.seq + 1, phase: 'learner', line: null, repairing: false, micOpen: true };
      return enter(s, s.step + 1);
    }
    case 'answer':
    case 'unverified': {
      if (s.phase !== 'learner' || !s.micOpen || a.seq !== s.seq) return s;
      const step = currentLearner(s);
      if (!step) return s;
      const rec = s.turns[step.id];
      const written = !!a.written;
      let next = setTurn({ ...s, written: s.written || written }, step.id, { attempts: rec.attempts + 1, written: rec.written || written });
      if (a.type === 'unverified') {
        // Never a fake grade: the turn stays unverified and the dialogue goes on canonically (default branch).
        next = setTurn({ ...next, lastTag: undefined }, step.id, { outcome: 'unverified', tag: undefined });
        return enter(next, s.step + 1);
      }
      const firstWrong = a.status === 'wrong' && rec.graded && !s.exam && !rec.firstWrong;
      if (firstWrong) {
        next = setTurn(next, step.id, { firstWrong: true });
        return { ...next, seq: s.seq + 1, phase: 'retryOffer', micOpen: false, turnPractice: true };
      }
      next = setTurn({ ...next, lastTag: a.tag }, step.id, { outcome: a.status, tag: a.tag });
      return enter(next, s.step + 1);
    }
    case 'hint': {
      if (s.exam || (s.phase !== 'learner' && s.phase !== 'retryOffer')) return s;
      return a.kind === 'ordinary' ? { ...s, hintUsed: true } : { ...s, helpUsed: true };
    }
    case 'replay':
      return s; // free listening: changes nothing, is not a retry
    case 'retryTurn': {
      if (s.phase !== 'retryOffer') return s;
      const step = currentLearner(s);
      if (!step) return s;
      const next = setTurn(s, step.id, { retried: true });
      if (step.repair) return { ...next, seq: s.seq + 1, phase: 'partner', line: step.repair, repairing: true, micOpen: false, turnPractice: true };
      return { ...next, seq: s.seq + 1, phase: 'learner', micOpen: true, turnPractice: true };
    }
    case 'continue': {
      const step = currentLearner(s);
      if (!step) return s;
      // Declining the practice repeat keeps the first wrong as the turn's mistake.
      if (s.phase === 'retryOffer') return enter(setTurn({ ...s, lastTag: undefined }, step.id, { outcome: 'wrong' }), s.step + 1);
      // Moving on without an answer = Keçildi for this turn; the dialogue goes on canonically. On a practice repeat the
      // first wrong stays the turn's mistake (leaving the repeat never erases it — review 17 Dec 2026).
      if (s.phase === 'learner') return enter(setTurn({ ...s, lastTag: undefined }, step.id, { outcome: s.turns[step.id].firstWrong ? 'wrong' : 'skipped', tag: undefined }), s.step + 1);
      return s;
    }
    case 'restartPractice': {
      if (!s.done || s.exam) return s;
      const s0: DialogueState = {
        ...s, step: -1, phase: 'partner', line: null, repairing: false, micOpen: false, turnPractice: false,
        turns: freshTurns(s.spec), helpUsed: false, hintUsed: false, written: false, lastTag: undefined,
        done: false, outcome: null, revealText: false, practice: true,
      };
      return enter(s0, 0);
    }
    default:
      return s;
  }
}
