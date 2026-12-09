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
import { weakKinds } from '../utils/errorKinds';
import { buildHomeCourse } from '../utils/homeCourse';
import { lessonFlow, lessonTaskIds } from '../utils/designLesson';
import { ONBOARDING_KEY, parsePreferences, type GoalId } from '../utils/onboarding';
import { cardSeconds, dailyPlan, daysBetween, taskSeconds, type DailyPlan, type NextPart } from '../utils/personalPlan';
import { localDay } from '../utils/rewards';
import { dueItems } from '../utils/spacedReview';
import type { LessonProgress } from './types';

/** Weak Qaydalar rules, weakest first (the daily review practises them). */
export function weakRuleIds(): string[] {
  return Object.entries(useRulesStore.getState().stats).filter(([, s]) => strengthOf(s) === 'weak')
    .sort((a, b) => (b[1].wrong - b[1].right) - (a[1].wrong - a[1].right) || a[0].localeCompare(b[0])).map(([id]) => id);
}

/** The next lesson part: the first unfinished lesson of the current section (as the home map counts it); none when the
 *  section's lessons are all done (its exam comes next) or the course has no section ready. */
export function nextLessonPart(completedLessons: readonly string[], u: { placementResults: Parameters<typeof buildHomeCourse>[0]['placementResults']; sectionExams?: Parameters<typeof buildHomeCourse>[0]['sectionExams'] }, secondsPerCard: number): NextPart | undefined {
  const course = buildHomeCourse({ modules: getAllModules(), language: 'en', level: 'A1', completedLessons,
    availableLessonIds: new Set(lessons.map(l => l.id)), placementResults: u.placementResults, sectionExams: u.sectionExams });
  const current = course.items.find(i => i.state === 'current');
  const done = new Set(completedLessons);
  const id = current && getModuleById(current.id)?.lessonIds.find(x => !done.has(x) && getDesignLesson(x) && !getDesignLesson(x)!.exam);
  const lesson = id ? getDesignLesson(id) : undefined;
  if (!lesson) return undefined;
  return { lessonId: lesson.id, tasks: lessonTaskIds(lesson).required.length, seconds: Math.round(lessonFlow(lesson).length * secondsPerCard) };
}

/** The last day (local) a lesson part was really finished — not a part opened by a passed “Bilirəm” check (no evidence). */
export function lastNewDay(progress: readonly LessonProgress[]): string | undefined {
  const days = progress.filter(p => p.completed && p.evidence && p.completedAt).map(p => localDay(new Date(p.completedAt!)));
  return days.sort().pop();
}

export interface TodayPlan { plan: DailyPlan; part?: NextPart; minutes: number; goal?: GoalId; dueTotal: number }

/** Today's plan. Loads the stores it reads (a store that cannot be read counts as empty). */
export async function todayPlan(today = localDay()): Promise<TodayPlan> {
  await Promise.all([useReviewStore, useMistakeStore, useRulesStore, usePlanStore].map(s => s.getState().load().catch(() => {})));
  const raw = await AsyncStorage.getItem(ONBOARDING_KEY).catch(() => null);
  const prefs = raw ? parsePreferences(raw) : undefined;
  const minutes = prefs?.minutes ?? 10;
  const u = useUserStore.getState(), p = usePlanStore.getState();
  const dueTotal = dueItems(useReviewStore.getState().items, today).length;
  const weak = weakKinds(useMistakeStore.getState().stats, Date.now()).length + weakRuleIds().length;
  const part = nextLessonPart(u.completedLessons, u, cardSeconds(p.cardTiming));
  const plan = dailyPlan({ minutes, secondsPerTask: taskSeconds(p.timing), due: dueTotal, weak, daysSinceNew: daysBetween(lastNewDay(u.lessonProgress), today), part });
  return { plan, part, minutes, goal: prefs?.goal, dueTotal };
}
