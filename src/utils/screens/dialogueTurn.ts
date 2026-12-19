// V2 S3 “Mini dialoq” — one learner turn, graded like a voice answer of its own (pure, no React). The talk's flow is
// dialogue.ts; this file turns what the learner said or wrote into the reducer's action. Tests: scripts/check-screens.cjs
// (d4_c12 block).
import type { DialogueTurnData, VoiceTask } from '../../data/designLessonTypes';
import { joinSituation, partsMissing, situationParts, type Graded } from '../designLesson';
import type { DialogueSpec } from './dialogue';

type Talk = VoiceTask & { dialogue: NonNullable<VoiceTask['dialogue']> };
/** The S3 “Mini dialoq” modes (Faza 2 paket C: S3.temir — the partner speaks too fast, the learner asks for it again;
 *  S3.baslat — the learner opens and closes the talk). */
export const S3_SCREENS: readonly string[] = ['S3.budaq', 'S3.temir', 'S3.baslat'];
export const isTalk = (t: unknown): t is Talk => Boolean(t && (t as VoiceTask).type === 'voice' && S3_SCREENS.includes((t as VoiceTask).screen ?? '') && (t as VoiceTask).dialogue);

/** The reducer's spec: the partner speaks as “P” (one stranger's voice, check-screens). */
export const specOf = (task: Talk): DialogueSpec => ({
  turns: task.dialogue.steps.map(st => st.kind === 'partner'
    ? { kind: 'partner' as const, speaker: 'P', text: st.text, branches: st.branches, onlyBranch: st.onlyBranch, ...(st.rate ? { rate: st.rate } : {}) }
    : { kind: 'learner' as const, id: st.id, ...(st.repair ? { repair: { speaker: 'P', text: st.repair } } : {}), ...(st.skipOn ? { skipOn: st.skipOn } : {}) }),
});

export const turnOf = (task: Talk, id: string) => task.dialogue.steps.find((st): st is { kind: 'learner' } & DialogueTurnData => st.kind === 'learner' && st.id === id);

/** The turn as a voice task of its own: its rule and explanations, its examples and parts (“Bir hissə qaldı”). */
export const turnTask = (task: Talk, turn: DialogueTurnData): VoiceTask => ({
  ...task, rule: turn.rule, variants: turn.variants, sample: undefined, reply: undefined, dialogue: undefined,
  situation: { who: '', samples: turn.samples, parts: turn.parts ?? [] },
});

export type TurnJudgement =
  /** Not recognised: never a mistake (spoken → the turn is unverified; with a part held only a notice). */
  | { kind: 'unknown' }
  /** Only some parts: kept, the learner says the rest (✓ / ○ in the turn panel). */
  | { kind: 'held'; held: string[]; parts: { done: boolean; text: string }[] }
  | { kind: 'answer'; status: 'correct' | 'partial' | 'wrong'; text: string; graded: Graded; tag?: string };

/** What the learner said (or wrote) on this turn. `grade` is the lesson's grader (with its partial options). */
export function judgeTurn(task: Talk, turn: DialogueTurnData, held: string[], value: string, spoken: boolean, grade: (t: VoiceTask, v: string, spoken: boolean) => Graded): TurnJudgement {
  const t = turnTask(task, turn);
  let text = value.trim();
  let graded = grade(t, text, spoken);
  if (held.length && graded.status !== 'correct' && graded.status !== 'partial') {
    const joined = joinSituation(t, held, text, spoken);
    if (joined) { text = joined.text; graded = joined.graded; }
  }
  if (graded.status === 'unknown' || graded.status === 'empty') return { kind: 'unknown' };
  if (graded.status !== 'correct' && graded.status !== 'partial' && partsMissing(t, text)) {
    // The same part said again is not added twice.
    const before = situationParts(t, held.join(' ')), now = situationParts(t, value);
    const next = !held.length || now.some((p, i) => p.done && !before[i]?.done) ? [...held, value.trim()] : held;
    return { kind: 'held', held: next, parts: situationParts(t, next.join(' ')) };
  }
  const status = graded.status === 'correct' ? 'correct' : graded.status === 'partial' ? 'partial' : 'wrong';
  const tag = status === 'wrong' ? undefined : Object.entries(turn.tags ?? {}).find(([, re]) => new RegExp(re, 'iu').test(text.replace(/[’‘]/g, "'")))?.[0];
  return { kind: 'answer', status, text, graded, tag };
}
