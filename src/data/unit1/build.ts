// Small helpers so Bölmə 1 lessons read like the lesson document, not like plumbing.
// Every learner-facing string stays in the lesson files; nothing is generated here.
import type { PacketGoal, PacketRule } from '../b1PacketTypes';
import type { Explanation, Variant } from '../designLessonTypes';
import type { ErrorKind } from '../../utils/errorKinds';

/** Five-part explanation (“Sənin cavabın” is filled with the learner's real answer). */
export const ex = (answers: string, reason: string, rule: string, example: string): Explanation => ({ answers, reason, rule, example });

/** Explanation for any other confirmed wrong answer. */
/** Marks article and plural mistakes as written-only (Variant.written): in speech they are not taken as errors. */
export const spokenSafe = (vs: Variant[]): Variant[] => vs.map(x => x.kind === 'article' || x.kind === 'plural' ? { ...x, written: true } : x);
export const other = (short: string, explain: Explanation, kind?: ErrorKind): Variant => ({ match: { other: true }, short, explain, ...(kind ? { kind } : {}) });
/** Explanation for one chosen option (choice tasks) or one sentence row (match tasks). */
export const pick = (option: string, short: string, explain: Explanation, kind?: ErrorKind): Variant => ({ match: { option }, short, explain, ...(kind ? { kind } : {}) });
/** Explanation when the answer does another job (e.g. a farewell where a greeting was needed). */
export const insteadOf = (goal: PacketGoal, short: string, explain: Explanation, kind?: ErrorKind): Variant => ({ match: { goal }, short, explain, ...(kind ? { kind } : {}) });

/** Answer rule by communicative goal(s); `answers` are the model answers shown after a mistake. */
export const goal = (goals: PacketGoal[], answers: string[]): PacketRule => ({ goals, answers });
/** Answer rule for an exact word or phrase (listening, word-order). */
export const exact = (...answers: string[]): PacketRule => ({ answers, exact: true });
