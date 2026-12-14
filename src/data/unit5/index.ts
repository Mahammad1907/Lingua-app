// Bölmə 5 — "Əşyalar və rənglər" (docs/BOLME_5_XERITESI.md). Map lessons are written one by one (8 Dec 2026: Dərs 1 in
// two parts, 1a and 1b). New words: 2–4 Yeni söz cards per lesson, the rest highlighted inside tasks (src/data/freshWords.ts).
// Cards are written in their final order in each lesson file; numbered() only renumbers them 1…n.
import type { DesignLesson } from '../designLessonTypes';
import { lesson1, lesson1_2 } from './lesson1';
import { lesson2 } from './lesson2';
import { lesson3, lesson3_2 } from './lesson3';
import { lesson4, lesson4_2 } from './lesson4';
import { lesson5, lesson5_2 } from './lesson5';
import { lesson6 } from './lesson6';
import { lesson7 } from './lesson7';
import { lesson8 } from './lesson8';
import { exam } from './exam';
import { unit5Pools } from './pools';
import { withPools } from '../poolBuild';

export function numbered(lesson: DesignLesson): DesignLesson {
  return { ...lesson, cards: lesson.cards.map((c, i) => ('number' in c ? { ...c, number: i + 1 } : c)) as DesignLesson['cards'] };
}

// Order 77 on: right after the Bölmə 4 exam (order 76).
export const unit5Lessons: DesignLesson[] = [lesson1, lesson1_2, lesson2, lesson3, lesson3_2, lesson4, lesson4_2, lesson5, lesson5_2, lesson6, lesson7, lesson8].map(numbered).map(withPools(unit5Pools));
export const unit5Exam: DesignLesson[] = [numbered(exam)];
