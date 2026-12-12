// Fərdi plan (docs/AGILLI_OYRENIM.md §4): what the plan measures on the phone — the learner's own seconds per task and
// the verified independent answers of each day (for the week view). Own storage key; never changes a score.
// Every change waits for the stored value first; a failed read drops the change instead of saving over it.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { localDay } from '../utils/rewards';
import { addTiming, MAX_SECONDS, type DayLog, type Timing } from '../utils/personalPlan';
import { addDays } from '../utils/spacedReview';

const KEY = '@birtalk_plan_v1';
/** Day logs older than this are dropped (the week view needs 7). */
export const KEEP_DAYS = 35;

interface PlanState {
  /** Seconds per answered task / per lesson card (personalPlan taskSeconds / cardSeconds). */
  timing: Timing; cardTiming: Timing; days: Record<string, DayLog>; hydrated: boolean;
  /** The last day (local) a lesson part that was not finished before was finished (a repeated lesson does not count). */
  newPartDay?: string;
  load: () => Promise<void>;
  /** One verified independent answer (counted for the day). */
  answered: (correct: boolean) => void;
  /** A lesson part not finished before was finished now; `seconds` = how long it took (each card clipped), `tasks` = its
   *  answered tasks (Planım counts them as done today). */
  partDone: (seconds: number, tasks?: number) => void;
  /** How long one independently answered task took, from shown to the next card (the learner's speed). */
  timed: (seconds: number) => void;
  /** One answered daily review card (Köməklə too) and its seconds: done today, so the plan gives only the rest. */
  reviewed: (seconds: number) => void;
  /** A finished lesson part: its seconds per card (each card's time clipped first, so a pause does not count). */
  lessonTimed: (secondsPerCard: number) => void;
}

const validTiming = (t: unknown): t is Timing => Boolean(t) && typeof (t as Timing).n === 'number' && typeof (t as Timing).sum === 'number';
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const optNumber = (v: unknown) => v === undefined || typeof v === 'number';
const validDay = (d: unknown): d is DayLog => Boolean(d) && typeof (d as DayLog).answered === 'number' && typeof (d as DayLog).right === 'number'
  && optNumber((d as DayLog).review) && optNumber((d as DayLog).reviewSeconds) && optNumber((d as DayLog).partSeconds) && optNumber((d as DayLog).partTasks);

let loading: Promise<void> | undefined;
let writes: Promise<void> = Promise.resolve();

export const usePlanStore = create<PlanState>((set, get) => {
  /** Every change waits for the stored value; a failed read drops it (answers in that moment are lost, never saved over). */
  /** The day logs without the ones older than KEEP_DAYS. */
  const recent = (today: string) => { const oldest = addDays(today, -KEEP_DAYS); return Object.fromEntries(Object.entries(get().days).filter(([d]) => d > oldest)); };
  const change = (apply: () => void) => {
    get().load().then(() => {
      apply();
      const snapshot = JSON.stringify({ timing: get().timing, cardTiming: get().cardTiming, days: get().days, newPartDay: get().newPartDay });
      writes = writes.catch(() => {}).then(() => AsyncStorage.setItem(KEY, snapshot));
      void writes.catch(() => {});
    }, () => {});
  };
  return {
  timing: { n: 0, sum: 0 }, cardTiming: { n: 0, sum: 0 }, days: {}, hydrated: false,
  load: () => {
    if (get().hydrated) return Promise.resolve();
    loading ??= (async () => {
      let raw: string | null;
      try { raw = await AsyncStorage.getItem(KEY); } catch (error) { loading = undefined; throw error; }
      try {
        const v = raw ? JSON.parse(raw) as { timing?: unknown; cardTiming?: unknown; days?: Record<string, unknown>; newPartDay?: unknown } : null;
        if (v && typeof v === 'object') {
          // Nothing is in memory yet: every change waits for this load.
          const days = Object.fromEntries(Object.entries(v.days ?? {}).filter(([k, d]) => DAY.test(k) && validDay(d))) as Record<string, DayLog>;
          set({ days, newPartDay: typeof v.newPartDay === 'string' && DAY.test(v.newPartDay) ? v.newPartDay : undefined, timing: validTiming(v.timing) ? v.timing : { n: 0, sum: 0 }, cardTiming: validTiming(v.cardTiming) ? v.cardTiming : { n: 0, sum: 0 } });
        }
      } catch { /* A broken value only resets the plan's measurements. */ }
      set({ hydrated: true });
    })();
    return loading;
  },
  answered: correct => change(() => {
    const today = localDay(), days = recent(today);
    const log = days[today] ?? { answered: 0, right: 0 };
    days[today] = { ...log, answered: log.answered + 1, right: log.right + (correct ? 1 : 0) };
    set({ days });
  }),
  partDone: (seconds, tasks = 0) => change(() => {
    const today = localDay(), days = recent(today);
    const log = days[today] ?? { answered: 0, right: 0 };
    days[today] = { ...log, partSeconds: (log.partSeconds ?? 0) + Math.max(0, seconds), partTasks: (log.partTasks ?? 0) + Math.max(0, tasks) };
    set({ days, newPartDay: today });
  }),
  timed: seconds => change(() => set({ timing: addTiming(get().timing, seconds) })),
  reviewed: seconds => change(() => {
    const today = localDay(), days = recent(today);
    const log = days[today] ?? { answered: 0, right: 0 };
    days[today] = { ...log, review: (log.review ?? 0) + 1, reviewSeconds: (log.reviewSeconds ?? 0) + Math.min(MAX_SECONDS, Math.max(0, seconds)) };
    set({ days });
  }),
  lessonTimed: secondsPerCard => change(() => set({ cardTiming: addTiming(get().cardTiming, secondsPerCard) })),
};
});
