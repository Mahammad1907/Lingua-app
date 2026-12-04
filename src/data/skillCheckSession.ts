// Bacarıq yoxlaması as a lesson (user, 2 Dec 2026): up to 8 tasks from the map lesson's parts and pool (2 per skill),
// earlier mistakes first, never the same set as last time (src/utils/skills.ts buildSkillCheck). Run by the same
// DesignLesson screens; no Kömək, no retry round, no carried / mixed tasks; the result screen scores each skill.
import { reviewTask, lessonFlow } from '../utils/designLesson';
import { buildSkillCheck } from '../utils/skills';
import { mapKeyOf, useSkillStore } from '../store/skillStore';
import { useCarryStore } from '../store/carryStore';
import { designLessons } from './designLessons';
import type { DesignLesson, TaskWithReview } from './designLessonTypes';

export const CHECK_PREFIX = 'check:';
export const partsOf = (mapKey: string) => designLessons.filter(l => !l.exam && !l.reviewOf && mapKeyOf(l) === mapKey);

export function buildSkillCheckLesson(mapKey: string): DesignLesson | undefined {
  const parts = partsOf(mapKey);
  if (!parts.length) return undefined;
  const mistakes = Object.keys(useCarryStore.getState().items);
  const lastCheck = useSkillStore.getState().lessons[mapKey]?.lastCheck;
  const items = buildSkillCheck(parts, { mistakes, lastCheck });
  const cards: DesignLesson['cards'] = [];
  const used = new Set<string>();
  for (const item of items) {
    const lesson = parts.find(l => l.id === item.lessonId);
    if (!lesson) continue;
    const task = (item.version === 'review' ? reviewTask(lesson, item.taskId)
      : [...lessonFlow(lesson), ...(lesson.pool ?? [])].find(c => c.id === item.taskId)) as TaskWithReview | undefined;
    if (!task || used.has(task.id)) continue;
    used.add(task.id);
    cards.push({ ...task, number: cards.length + 1 } as TaskWithReview);
  }
  if (!cards.length) return undefined;
  const base = parts[0];
  return {
    ...base, id: `${CHECK_PREFIX}${mapKey}`, part: undefined, title: base.title, section: 'Bacarıq yoxlaması', cards, pool: [], vocabulary: [],
    skillCheck: { mapKey, items: items.filter(i => used.has(i.taskId)), partIds: parts.map(l => l.id) },
    result: { ...base.result, done: ['Bacarıq yoxlaması', ''], incomplete: 'Yoxlama tamamlanmadı.', goals: [], closing: '' },
  };
}
