// Every lesson that runs on the new screens (src/components/design/DesignLesson.tsx).
// Order matters: scripts/check-taught.cjs counts words as taught in this order.
import type { DesignLesson } from './designLessonTypes';
import { lesson1Design } from './lesson1Design';
import { unit1Pools } from './unit1/pools';
import { unit1Lessons } from './unit1';
import { unit1Exam } from './unit1/exam';
import { unit2Exam, unit2Lessons } from './unit2';
import { unit3Exam, unit3Lessons } from './unit3';
import { unit4Exam, unit4Lessons } from './unit4';
import { unit5Exam, unit5Lessons } from './unit5';
import { unit6Exam, unit6Lessons } from './unit6';
import { withExplains } from './explainCards';
import { withKindTags } from './errorKindTags';
import { withOrder } from './lessonOrder';
import { withScreens } from './screens';
import { withPronunciation } from './pronunciation';

// Müəllim izahı cards are added to every lesson here (src/data/explainCards.ts, 21 Nov 2026).
// Lesson 1 gets its repeat pool here (the pools live in unit1/pools.ts).
// Pilot order map (lessonOrderMap.json, 15 Dec 2026): a few tasks move inside their lesson before the explain cards are added.
/** The lessons as their files write them (no V2 screen overrides yet): the source the pilot checks compare with. */
export const rawDesignLessons: DesignLesson[] = [{ ...lesson1Design, pool: unit1Pools[lesson1Design.id] }, ...unit1Lessons, ...unit1Exam, ...unit2Lessons, ...unit2Exam, ...unit3Lessons, ...unit3Exam, ...unit4Lessons, ...unit4Exam, ...unit5Lessons, ...unit5Exam, ...unit6Lessons, ...unit6Exam];
// withPronunciation last: readings and IPA from the shared base (src/data/pronunciation, 18 Dec 2026), screens included.
export const designLessons: DesignLesson[] = rawDesignLessons.map(l => withScreens(l)).map(l => withOrder(l)).map(withExplains).map(withKindTags).map(withPronunciation);
export const getDesignLesson = (id: string) => designLessons.find(l => l.id === id);
/** Faza 2/3 (Opus review, 19 Dec 2026): the lessons as they will be once the owner opens the pilots — every unit's switch
 *  on and no override waiting. Only the screen check (src/app/audit.tsx ?pending=1) uses it: a waiting pilot is fitted
 *  before it is opened. Learners never see it. Built on first use. */
let pending: DesignLesson[] | undefined;
export const pendingDesignLessons = (): DesignLesson[] => (pending ??= rawDesignLessons
  .map(l => withScreens(l, new Proxy({}, { get: () => true }) as Record<number, boolean>, new Set()))
  .map(l => withOrder(l)).map(withExplains).map(withKindTags).map(withPronunciation));
