// Fərdi plan (docs/AGILLI_OYRENIM.md §4): today's plan from the stored data — the chosen minutes (onboarding), the
// learner's measured speed (planStore), the due review (reviewStore), weak error kinds and rules, and the next lesson part
// of the current section. Used by the daily review (its size) and by “Planım” (step 6).
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAllModules, getModuleById } from './modules';
import { lessons } from './lessons';
import { getDesignLesson } from './designLessons';
import { useReviewStore } from '../store/reviewStore';
import { useMistakeStore } from '../store/mistakeStore';
import { strengthOf, useRulesStore } from '../store/rulesStore';
import { usePlanStore } from '../store/planStore';
import { useUserStore } from '../store/userStore';
import { ERROR_KIND_LABEL, weakKinds } from '../utils/errorKinds';
import { ordinal } from '../utils/ordinal';
import type { PlanFacts } from '../utils/planView';
import { getRule } from './rules';
import { buildHomeCourse } from '../utils/homeCourse';
import { lessonTaskIds, partCards } from '../utils/designLesson';
import { ONBOARDING_KEY, parsePreferences, storedGoal, type GoalId } from '../utils/onboarding';
import { cardSeconds, dailyPlan, daysBetween, taskSeconds, type DailyPlan, type NextPart } from '../utils/personalPlan';
import { localDay } from '../utils/rewards';
import { dueItems } from '../utils/spacedReview';
import type { LessonProgress } from './types';
import type { ReviewItem } from '../utils/spacedReview';

/** Weak Qaydalar rules, weakest first (the daily review practises them). */
export function weakRuleIds(): string[] {
  return Object.entries(useRulesStore.getState().stats).filter(([, s]) => strengthOf(s) === 'weak')
    .sort((a, b) => (b[1].wrong - b[1].right) - (a[1].wrong - a[1].right) || a[0].localeCompare(b[0])).map(([id]) => id);
}

/** The current section (the home map's “current” rule) and its ready lessons not finished yet, in map order (no exam).
 *  With test access (TEST_OPEN_SECTIONS) a section whose lessons are done but whose exam is not passed no longer counts
 *  as current, so the next section is offered — as the map does. */
export function currentSection(completedLessons: readonly string[], u: { placementResults: Parameters<typeof buildHomeCourse>[0]['placementResults']; sectionExams?: Parameters<typeof buildHomeCourse>[0]['sectionExams'] }) {
  const course = buildHomeCourse({ modules: getAllModules(), language: 'en', level: 'A1', completedLessons,
    availableLessonIds: new Set(lessons.map(l => l.id)), placementResults: u.placementResults, sectionExams: u.sectionExams });
  const current = course.items.find(i => i.state === 'current');
  const done = new Set(completedLessons);
  const left = (current && getModuleById(current.id)?.lessonIds.filter(x => !done.has(x) && getDesignLesson(x) && !getDesignLesson(x)!.exam)) || [];
  return current ? { unit: current.order, left } : undefined;
}

/** The next lesson part: the first unfinished lesson of the current section; none when the course has no section ready. */
export function nextLessonPart(completedLessons: readonly string[], u: Parameters<typeof currentSection>[1], secondsPerCard: number): NextPart | undefined {
  const id = currentSection(completedLessons, u)?.left[0];
  const lesson = id ? getDesignLesson(id) : undefined;
  if (!lesson) return undefined;
  return { lessonId: lesson.id, tasks: lessonTaskIds(lesson).required.length, seconds: Math.round(partCards(lesson) * secondsPerCard) };
}

/** “Dərs 4 · 2-ci hissə” (the plan's row; the section is said in the forecast). */
export const partLabel = (l: { number?: number; order: number; part?: number }) => `Dərs ${l.number ?? l.order}${l.part ? ` · ${ordinal(l.part)} hissə` : ''}`;

/** The last day (local) a new lesson part was finished: planStore.newPartDay (a repeated lesson does not count). Before
 *  that was recorded, the latest finished part with evidence (not one opened by a passed “Bilirəm” check). */
export function lastNewDay(progress: readonly LessonProgress[], newPartDay?: string): string | undefined {
  if (newPartDay) return newPartDay;
  const days = progress.filter(p => p.completed && p.evidence && p.completedAt).map(p => localDay(new Date(p.completedAt!)));
  return days.sort().pop();
}

export interface TodayPlan { plan: DailyPlan; part?: NextPart; minutes: number; goal?: GoalId; dueTotal: number; facts: PlanFacts }

/** Today's plan. Loads the stores it reads (a store that cannot be read counts as empty). `valid`: the review items the
 *  daily review can show (reviewSession passes reviewInfo), so the plan counts the same due items the session does. */
export async function todayPlan(today = localDay(), valid: (i: ReviewItem) => boolean = () => true): Promise<TodayPlan> {
  await Promise.all([useReviewStore, useMistakeStore, useRulesStore, usePlanStore].map(s => s.getState().load().catch(() => {})));
  const raw = await AsyncStorage.getItem(ONBOARDING_KEY).catch(() => null);
  const prefs = raw ? parsePreferences(raw) : undefined;
  const minutes = prefs?.minutes ?? 10;
  const u = useUserStore.getState(), p = usePlanStore.getState();
  const items = useReviewStore.getState().items;
  const due = dueItems(items, today).filter(valid), dueTotal = due.length;
  const kinds = weakKinds(useMistakeStore.getState().stats, Date.now()), rules = weakRuleIds();
  const weak = kinds.length + rules.length;
  const section = currentSection(u.completedLessons, u);
  const part = nextLessonPart(u.completedLessons, u, cardSeconds(p.cardTiming));
  const log = p.days[today];
  const secondsPerTask = taskSeconds(p.timing);
  const daysSinceNew = daysBetween(lastNewDay(u.lessonProgress, p.newPartDay), today);
  const plan = dailyPlan({ minutes, secondsPerTask, due: dueTotal, weak, part,
    daysSinceNew, done: { review: log?.review ?? 0, reviewSeconds: log?.reviewSeconds, partSeconds: log?.partSeconds } });
  const partLesson = part ? getDesignLesson(part.lessonId) : undefined;
  const facts: PlanFacts = { plan, minutes, secondsPerTask, log, dueTotal, daysSinceNew,
    part: part && partLesson ? { label: partLabel(partLesson), tasks: part.tasks, seconds: part.seconds } : undefined,
    // The planned ones are the first due items (smartReview takes them in this order).
    overdue: due.slice(0, plan.review).filter(i => i.dueDay < today).length,
    weakLabel: kinds.length ? ERROR_KIND_LABEL[kinds[0]] : rules.length ? getRule(rules[0])?.title : undefined,
    started: Object.keys(items).length > 0 || u.completedLessons.length > 0, measured: p.timing.n,
    left: section && section.left.length ? { unit: section.unit, parts: section.left.length } : undefined };
  return { plan, part, minutes, goal: storedGoal(raw), dueTotal, facts };
}
