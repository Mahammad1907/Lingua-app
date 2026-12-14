// “Əvvəlki bölmədən” (user, 2 Dec 2026 — interleaving): every lesson part from Bölmə 2 on ends with practice from the
// EARLIER sections, mixed in, so old material keeps coming back inside new lessons, not only in Gündəlik təkrar.
// • Only existing tasks are used (no new content), from lessons the learner has finished in earlier sections, so every
//   word in them was taught before (check-taught holds by construction).
// • 1 task per part of a split lesson, 2 for a lesson in one part. The review version (another situation) is preferred.
// • Practice only, like “Keçən dərsdə səhv etmişdin”: not part of the lesson's score, retry or schedule.
// • No speaking tasks (Expo Go cannot always check them), no exams, no review sessions.
import type { DesignLesson, DesignTask } from '../data/designLessonTypes';
import { lessonFlow, isTask } from './designLesson';

/** Hints that point into their own lesson (“kartı xatırla”, “bu dərsin ilk sözü”, “1-ci hissədə”, “Dərs 2-dəki”) make no
 *  sense inside another lesson, so such tasks are not used here. */
export const LOCAL_REF = /bu dərs|bu hissə|kart(ı|da|dakı|lardakı|ı xatırla)\b|\d-(ci|cü|cı|cu) hissə|Dərs \d|əvvəlki dərs|keçən dərs/i;
const textsOf = (t: unknown): string => JSON.stringify(t ?? '');

export interface MixedPick { lessonId: string; taskId: string; version: 'main' | 'review' }

export const mixedKey = (lessonId: string, taskId: string) => `mix:${lessonId}::${taskId}`;

export function mixedCount(lesson: DesignLesson, all: DesignLesson[]): number {
  const unit = lesson.unit ?? 1;
  if (unit < 2 || lesson.exam || lesson.reviewOf) return 0;
  const parts = all.filter(l => (l.unit ?? 1) === unit && !l.exam && (l.number ?? l.order) === (lesson.number ?? lesson.order)).length;
  return parts > 1 ? 1 : 2;
}

/** Candidate tasks for a lesson: tasks of finished lessons in earlier sections (or all earlier lessons when `completed` is undefined). */
export function mixedCandidates(lesson: DesignLesson, all: DesignLesson[], completed?: string[]): MixedPick[] {
  const unit = lesson.unit ?? 1;
  const out: MixedPick[] = [];
  for (const l of all) {
    if ((l.unit ?? 1) >= unit || l.exam || l.reviewOf) continue;
    if (completed && !completed.includes(l.id)) continue;
    for (const c of lessonFlow(l)) {
      if (!isTask(c) || c.type === 'voice') continue;
      const raw = l.cards.find(x => x.id === c.id) as ({ review?: Record<string, unknown> } & Record<string, unknown>) | undefined;
      const version = raw?.review ? 'review' : 'main';
      const shown = version === 'review' ? { ...raw, ...raw!.review } : raw;
      if (LOCAL_REF.test(textsOf([shown?.hint, shown?.why, shown?.prompt, shown?.title]))) continue;
      out.push({ lessonId: l.id, taskId: c.id, version });
    }
  }
  return out;
}

/** The picks for one run of a lesson: different lessons, different screen types when possible, never in `skip`. */
export function pickMixed(lesson: DesignLesson, all: DesignLesson[], opts: { completed?: string[]; skip?: Set<string>; rnd?: () => number } = {}): MixedPick[] {
  const n = mixedCount(lesson, all);
  if (!n) return [];
  const rnd = opts.rnd ?? Math.random;
  const pool = mixedCandidates(lesson, all, opts.completed).filter(p => !opts.skip?.has(`${p.lessonId}::${p.taskId}`))
    .map(p => ({ p, r: rnd() })).sort((a, b) => a.r - b.r).map(x => x.p);
  const out: MixedPick[] = [];
  const typeOf = (p: MixedPick) => (all.find(l => l.id === p.lessonId)?.cards.find(c => c.id === p.taskId) as DesignTask | undefined)?.type;
  for (const p of pool) {
    if (out.length >= n) break;
    if (out.some(o => o.lessonId === p.lessonId || typeOf(o) === typeOf(p))) continue;
    out.push(p);
  }
  for (const p of pool) { if (out.length >= n) break; if (!out.includes(p)) out.push(p); }
  return out;
}
