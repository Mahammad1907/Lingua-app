// Daily review session (18 Nov 2026): due tasks of finished lessons, each in its review situation
// (same skill, new situation), run by the same DesignLesson screens. No XP, no hearts, no end-of-lesson retry round.
import { isTask, reviewTask } from '../utils/designLesson';
import { addDays, type ReviewItem } from '../utils/spacedReview';
import { ordinal } from '../utils/ordinal';
import { useReviewStore } from '../store/reviewStore';
import { useMistakeStore } from '../store/mistakeStore';
import { useRulesStore } from '../store/rulesStore';
import { todayPlan, weakRuleIds } from './todayPlan';
import { mapKeyOf, useSkillStore } from '../store/skillStore';
import { useWordMemoryStore } from '../store/wordMemoryStore';
import { taskKinds, weakKinds } from '../utils/errorKinds';
import { needsRefresh, skillFill, skillOf, SKILLS } from '../utils/skills';
import { smartReview, type PickReason, type ReviewInfo } from '../utils/smartReview';
import { withPicks } from '../utils/planView';
import { localDay } from '../utils/rewards';
import type { TodayPlan } from './todayPlan';
import { dueWords } from '../utils/wordMemory';
import { getRule, ruleOfTask } from './rules';
import { TASK_WORDS } from './taskWords';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ONBOARDING_KEY, storedGoal } from '../utils/onboarding';
import { designLessons, getDesignLesson } from './designLessons';
import type { DesignLesson, TaskWithReview } from './designLessonTypes';
import type { LessonProgress } from './types';

/** Voice tasks need a microphone and a recogniser (Expo Go has none), so they are not part of the review. */
const reviewable = (card: DesignLesson['cards'][number]): card is TaskWithReview => isTask(card as never) && card.type !== 'voice';
const fieldIds = (t: TaskWithReview) => t.type === 'two' ? t.fields.map(f => f.id) : [t.id];

const label = (l: DesignLesson) => `Bölmə ${l.unit ?? 1} · Dərs ${l.number ?? l.order}${l.part ? ` · ${ordinal(l.part)} hissə` : ''}`;

/** `extra`: the “Bir az da məşq” tasks after a lesson or review (no further offer at its end). */
export function buildReviewLesson(items: ReviewItem[], today: string, extra = false): DesignLesson | undefined {
  const cards: DesignLesson['cards'] = [];
  const goals: DesignLesson['result']['goals'] = [];
  const reviewOf: Record<string, string> = {};
  let base: DesignLesson | undefined;
  for (const item of items) {
    const lesson = getDesignLesson(item.lessonId);
    const source = lesson ? [...lesson.cards, ...(lesson.pool ?? [])].find(c => c.id === item.taskId) : undefined;
    if (!lesson || lesson.exam || !source || !reviewable(source)) continue;
    const task = reviewTask(lesson, item.taskId) as TaskWithReview | undefined;
    if (!task) continue;
    const ids = fieldIds(task);
    if ([task.id, ...ids].some(id => id in reviewOf)) continue; // a clashing id would mix two skills up
    base ??= lesson;
    for (const id of [task.id, ...ids]) reviewOf[id] = item.key;
    const n = cards.length + 1;
    cards.push({ ...task, number: n } as TaskWithReview);
    const goal = lesson.result.goals.find(g => g.tasks.some(t => ids.includes(t) || t === task.id));
    goals.push({ group: label(lesson), text: `${n}. ${goal?.text ?? task.title}`, tasks: [ids[0]] });
  }
  if (!base || !cards.length) return undefined;
  return {
    id: `${extra ? 'extra' : 'review'}:${today}`, order: 0, title: extra ? 'Bir az da məşq' : 'Gündəlik təkrar', section: 'Təkrar', cards, reviewOf,
    notices: base.notices, vocabulary: [],
    result: {
      done: [extra ? 'Məşq tamamlandı' : 'Təkrar tamamlandı', 'Cavabların növbəti təkrarın vaxtını müəyyən edir.'],
      incomplete: extra ? 'Məşq tamamlanmadı.' : 'Təkrar tamamlanmadı.', goals,
      closing: 'Çətin gələnlər tezliklə yenidən gələcək, rahat olanlar isə daha gec.',
      button: 'Ana səhifəyə qayıt', technical: base.result.technical, unverified: base.result.unverified,
    },
  };
}

/** What a review item is (src/utils/smartReview.ts), from the version the review shows; undefined = not reviewable. */
export function reviewInfo(item: ReviewItem): ReviewInfo | undefined {
  const lesson = getDesignLesson(item.lessonId);
  const source = lesson ? [...lesson.cards, ...(lesson.pool ?? [])].find(c => c.id === item.taskId) : undefined;
  if (!lesson || lesson.exam || !source || !reviewable(source)) return undefined;
  const task = reviewTask(lesson, item.taskId) as TaskWithReview | undefined;
  if (!task) return undefined;
  const words = new Set<string>();
  for (const id of new Set([task.id, ...fieldIds(task)])) {
    const key = `${lesson.id}:${id}`;
    (TASK_WORDS[`${key}@review`] ?? TASK_WORDS[key] ?? []).forEach(w => words.add(w));
  }
  return { kinds: taskKinds(task), rule: ruleOfTask(item.taskId)?.id, skill: skillOf(task), mapKey: mapKeyOf(lesson),
    words: [...words], pool: Boolean(lesson.pool?.some(t => t.id === item.taskId)), context: task.context };
}

/** Ağıllı təkrar (docs/AGILLI_OYRENIM.md §3): today's review items. Loads every store it reads first (the lesson screen
 *  and the Qaydalar tab may not have loaded them); a store that cannot be read only leaves its extras out. */
export async function smartReviewItems(today: string): Promise<ReviewItem[]> {
  return (await reviewPicks(today)).picks.map(p => p.item);
}

/** Today's plan with the review counts the session will really have (a plan's weak and refresh places are only time —
 *  smartReview fills them when it finds such a task; free places go back to due tasks). Planım and the home card use it. */
export async function plannedToday(today = localDay()): Promise<TodayPlan | undefined> {
  const r = await reviewPicks(today);
  if (!r.plan) return undefined;
  if (!r.planned) return r.plan;
  const n = (...why: PickReason[]) => r.picks.filter(p => why.includes(p.reason)).length;
  const plan = withPicks(r.plan.plan, { review: n('due'), weak: n('kind', 'rule'), extra: n('skill', 'word') }, r.plan.facts.secondsPerTask, r.plan.facts.dueTotal, r.plan.part?.seconds);
  // The weak row names what was really picked: a rule when no kind task was found.
  const weakLabel = n('kind') === 0 && n('rule') > 0 ? getRule(weakRuleIds()[0])?.title : r.plan.facts.weakLabel;
  return { ...r.plan, plan, facts: { ...r.plan.facts, plan, weakLabel, overdue: r.picks.filter(p => p.reason === 'due' && p.item.dueDay < today).length } };
}

async function reviewPicks(today: string) {
  await Promise.all([useReviewStore, useMistakeStore, useRulesStore, useSkillStore, useWordMemoryStore].map(s => s.getState().load().catch(() => {})));
  const now = Date.now();
  // No stored choice (or a failed read) = no goal: every pool task fits, never a silent “daily”.
  const rawGoal = await AsyncStorage.getItem(ONBOARDING_KEY).catch(() => null);
  const goal = storedGoal(rawGoal);
  const weakRules = weakRuleIds();
  // The session is as long as today's plan says (fərdi plan: the chosen minutes, the learner's speed, room for a part).
  // A failure to build the plan never takes the review away: the session falls back to its usual size.
  const full = await todayPlan(today, i => Boolean(reviewInfo(i))).catch(() => undefined);
  const plan = full?.plan;
  // Today's planned time is used up: the review stays open as voluntary practice at its usual size (never blocked).
  const planned = plan && plan.review > 0 ? plan : undefined;
  const faded = Object.entries(useSkillStore.getState().lessons).flatMap(([mapKey, rec]) => SKILLS
    .filter(k => needsRefresh(rec.skills[k], now))
    .map(k => { const r = rec.skills[k]!; return { key: `${mapKey}:${k}`, left: skillFill(r, now) / (r.right / r.total) }; }))
    .sort((a, b) => a.left - b.left || a.key.localeCompare(b.key)).map(x => x.key);
  const picks = smartReview({
    items: useReviewStore.getState().items, today, info: reviewInfo,
    weakKinds: weakKinds(useMistakeStore.getState().stats, now),
    weakRules, faded, goal, size: planned ? planned.review + planned.weak + planned.extra : undefined, dueFirst: planned?.review,
    dueWords: dueWords(useWordMemoryStore.getState().items, today).map(i => i.taskId),
  });
  return { picks, plan: full, planned: Boolean(planned) };
}

/** Lessons finished before the schedule existed enter it once: difficult tasks (practiceNeeds) tomorrow, the rest in 3 days. */
export function registerFinishedLessons(progress: readonly LessonProgress[]) {
  const store = useReviewStore.getState();
  for (const p of progress) {
    if (!p.completed) continue;
    const lesson = designLessons.find(l => l.id === p.lessonId);
    if (!lesson || lesson.exam || Object.values(store.items).some(i => i.lessonId === lesson.id)) continue;
    const needs = new Set((p as LessonProgress & { practiceNeeds?: string[] }).practiceNeeds ?? []);
    const tasks = [...lesson.cards.filter(reviewable).map(t => ({ taskId: t.id, difficult: fieldIds(t).some(id => needs.has(id)) })),
      ...(lesson.pool ?? []).filter(reviewable).map(t => ({ taskId: t.id, difficult: false, fresh: true }))];
    if (tasks.length) store.registerLesson(lesson.id, tasks);
  }
}
export { addDays };
