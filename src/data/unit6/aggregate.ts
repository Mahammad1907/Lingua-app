// Müəllim izahı cards and Qaydalar names of Bölmə 6 (each lesson file exports its explains and `ruleMeta`).
import type { ExplainCard } from '../designLessonTypes';
import { explains as e_lesson1, ruleMeta as r_lesson1 } from './lesson1';
import { explains as e_lesson2, ruleMeta as r_lesson2 } from './lesson2';
import { explains as e_lesson3, ruleMeta as r_lesson3 } from './lesson3';
import { explains as e_lesson4, ruleMeta as r_lesson4 } from './lesson4';
import { explains as e_lesson5, ruleMeta as r_lesson5 } from './lesson5';
import { explains as e_lesson6, ruleMeta as r_lesson6 } from './lesson6';
import { explains as e_lesson7, ruleMeta as r_lesson7 } from './lesson7';
import { explains as e_lesson8, ruleMeta as r_lesson8 } from './lesson8';

export const unit6Explains: Record<string, { after: string; card: ExplainCard }[]> = {
  a1_en_b6_d1: e_lesson1,
  a1_en_b6_d2: e_lesson2,
  a1_en_b6_d3: e_lesson3,
  a1_en_b6_d4: e_lesson4,
  a1_en_b6_d5: e_lesson5,
  a1_en_b6_d6: e_lesson6,
  a1_en_b6_d7: e_lesson7,
  a1_en_b6_d8: e_lesson8,
};
export const unit6RuleMeta = { ...r_lesson1, ...r_lesson2, ...r_lesson3, ...r_lesson4, ...r_lesson5, ...r_lesson6, ...r_lesson7, ...r_lesson8 };
