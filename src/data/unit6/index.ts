// Bölmə 6 — "Yemək və içki" (docs/BOLME_6_XERITESI.md). Every map lesson is one part (11 Dec 2026). New words: 2–3 Yeni söz
// cards per lesson, the rest highlighted inside tasks (src/data/freshWords.ts). Cards are written in their final order in
// each lesson file; numbered() only renumbers them 1…n.
import type { DesignLesson } from '../designLessonTypes';
import { numbered } from '../unit5';
import { lesson1 } from './lesson1';
import { lesson2 } from './lesson2';
import { lesson3 } from './lesson3';
import { lesson4 } from './lesson4';
import { lesson5 } from './lesson5';
import { lesson6 } from './lesson6';
import { lesson7 } from './lesson7';
import { lesson8 } from './lesson8';
import { exam } from './exam';
import { unit6Pools } from './pools';
import { withPools } from '../poolBuild';

// Order 90 on: right after the Bölmə 5 exam (order 89).
export const unit6Lessons: DesignLesson[] = ([lesson1, lesson2, lesson3, lesson4, lesson5, lesson6, lesson7, lesson8] as DesignLesson[]).map(numbered).map(withPools(unit6Pools));
export const unit6Exam: DesignLesson[] = [numbered(exam)];
