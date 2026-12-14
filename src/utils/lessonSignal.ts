// Bilik siqnalı of a map lesson (user, 2 Dec 2026), from the saved progress: parts done / partial %, the Bacarıq
// yoxlaması and fading skills (src/utils/skills.ts signalOf). Used by the home map, the lesson sheet and the lesson end.
import { designLessons } from '../data/designLessons';
import { lessonFaded, mapKeyOf, type MapLessonSkills } from '../store/skillStore';
import { signalOf, type Signal } from './skills';

export function mapLessonPercent(mapKey: string, completed: readonly string[], partial: Record<string, number>): number {
  const parts = designLessons.filter(l => !l.exam && !l.reviewOf && mapKeyOf(l) === mapKey);
  if (!parts.length) return 0;
  return Math.round(parts.reduce((a, p) => a + (completed.includes(p.id) ? 100 : Math.min(99, partial[p.id] ?? 0)), 0) / parts.length);
}

export function lessonSignal(mapKey: string, completed: readonly string[], partial: Record<string, number>, rec: MapLessonSkills | undefined, now = Date.now()): Signal {
  return signalOf({ percent: mapLessonPercent(mapKey, completed, partial), checkPassed: Boolean(rec?.checkPassed), faded: lessonFaded(rec, now) });
}
