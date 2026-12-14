// A map lesson has at most 3 parts (user, 2 Dec 2026; a 4th step — Bacarıq yoxlaması — follows them).
// Lessons that were split into 4–5 parts on 26 Nov are regrouped here: the cards keep their order (so nothing is
// asked before it is taught), only the part borders move. Each new part gets its own intro and result texts.
import type { DesignLesson, IntroCard, ResultGoal, TaskWithReview } from './designLessonTypes';

type Card = DesignLesson['cards'][number];

export interface PartPlan {
  id: string; order: number; part: number; title?: string;
  intro: Omit<IntroCard, 'type' | 'badge' | 'start'> & { badge?: string; start?: string };
  /** Full card ids, in order (explain cards are added later by withExplains). */
  cards: string[];
  done: string[]; goals: ResultGoal[]; closing: string;
  /** Practice moved out of the lesson into the repeat pool (full card ids). */
  pool?: string[];
}

export function regroup(sources: DesignLesson[], plan: PartPlan): DesignLesson {
  const all = new Map<string, Card>();
  for (const l of sources) for (const c of [...l.cards, ...(l.pool ?? [])]) all.set(c.id, c);
  const take = (id: string) => {
    const c = all.get(id);
    if (!c) throw new Error(`${plan.id}: no card ${id}`);
    if (c.type === 'intro') throw new Error(`${plan.id}: ${id} is an intro`);
    return c;
  };
  const base = sources[0];
  const firstIntro = base.cards.find(c => c.type === 'intro') as IntroCard;
  const intro: IntroCard = { type: 'intro', badge: plan.intro.badge ?? firstIntro.badge, start: plan.intro.start ?? firstIntro.start,
    id: plan.intro.id, subtitle: plan.intro.subtitle, goals: plan.intro.goals };
  const cards = [intro, ...plan.cards.map(take)].map((c, i) => ('number' in c ? { ...c, number: i + 1 } : c)) as Card[];
  const ids = new Set(plan.cards);
  const vocabulary = sources.flatMap(l => l.vocabulary).filter(v => ids.has(v.teachCard));
  return {
    ...base, id: plan.id, order: plan.order, part: plan.part, title: plan.title ?? base.title, cards,
    pool: [...(plan.pool ?? []).map(take) as TaskWithReview[]],
    result: { ...base.result, done: plan.done, goals: plan.goals, closing: plan.closing },
    vocabulary,
  };
}
