// Müəllim izahı cards and Qaydalar names of Bölmə 5 (each lesson file exports its explains and `ruleMeta`).
import type { ExplainCard } from '../designLessonTypes';
import { explains2 as e_lesson1_2, ruleMeta as r_lesson1 } from './lesson1';
import { explains as e_lesson2, ruleMeta as r_lesson2 } from './lesson2';
import { explains2 as e_lesson3_2, ruleMeta as r_lesson3 } from './lesson3';
import { explains as e_lesson4, explains2 as e_lesson4_2, ruleMeta as r_lesson4 } from './lesson4';
import { explains2 as e_lesson5_2, ruleMeta as r_lesson5 } from './lesson5';
import { explains as e_lesson6, ruleMeta as r_lesson6 } from './lesson6';
import { explains as e_lesson7, ruleMeta as r_lesson7 } from './lesson7';
import { explains as e_lesson8, ruleMeta as r_lesson8 } from './lesson8';

export const unit5Explains: Record<string, { after: string; card: ExplainCard }[]> = {
  a1_en_b5_d1_2: e_lesson1_2,
  a1_en_b5_d2: e_lesson2,
  a1_en_b5_d3_2: e_lesson3_2,
  a1_en_b5_d4: e_lesson4,
  a1_en_b5_d4_2: e_lesson4_2,
  a1_en_b5_d5_2: e_lesson5_2,
  a1_en_b5_d6: e_lesson6,
  a1_en_b5_d7: e_lesson7,
  a1_en_b5_d8: e_lesson8,
};
export const unit5RuleMeta = { ...r_lesson1, ...r_lesson2, ...r_lesson3, ...r_lesson4, ...r_lesson5, ...r_lesson6, ...r_lesson7, ...r_lesson8 };
