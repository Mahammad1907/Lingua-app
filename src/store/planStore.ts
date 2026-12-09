// Fərdi plan (docs/AGILLI_OYRENIM.md §4): what the plan measures on the phone — the learner's own seconds per task and
// the verified independent answers of each day (for the week view). Own storage key; never changes a score.
// Every change waits for the stored value first; a failed read drops the change instead of saving over it.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { localDay } from '../utils/rewards';
import { addTiming, type DayLog, type Timing } from '../utils/personalPlan';
import { addDays } from '../utils/spacedReview';

const KEY = '@birtalk_plan_v1';
/** Day logs older than this are dropped (the week view needs 7). */
export const KEEP_DAYS = 35;

interface PlanState {
  /** Seconds per answered task / per lesson card (personalPlan taskSeconds / cardSeconds). */
  timing: Timing; cardTiming: Timing; days: Record<string, DayLog>; hydrated: boolean;
  load: () => Promise<void>;
  /** One verified independent answer (counted for the day). */
  answered: (correct: boolean) => void;
  /** How long one answered task took, from shown to the next card. */
  timed: (seconds: number) => void;
  /** A finished lesson part: its seconds per card (each card's time clipped first, so a pause does not count). */
  lessonTimed: (secondsPerCard: number) => void;
}

const validTiming = (t: unknown): t is Timing => Boolean(t) && typeof (t as Timing).n === 'number' && typeof (t as Timing).sum === 'number';
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const validDay = (d: unknown): d is DayLog => Boolean(d) && typeof (d as DayLog).answered === 'number' && typeof (d as DayLog).right === 'number';

let loading: Promise<void> | undefined;
let writes: Promise<void> = Promise.resolve();

export const usePlanStore = create<PlanState>((set, get) => {
  /** Every change waits for the stored value; a failed read drops it (answers in that moment are lost, never saved over). */
  const change = (apply: () => void) => {
    get().load().then(() => {
      apply();
      const snapshot = JSON.stringify({ timing: get().timing, cardTiming: get().cardTiming, days: get().days });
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
        const v = raw ? JSON.parse(raw) as { timing?: unknown; cardTiming?: unknown; days?: Record<string, unknown> } : null;
        if (v && typeof v === 'object') {
          // Nothing is in memory yet: every change waits for this load.
          const days = Object.fromEntries(Object.entries(v.days ?? {}).filter(([k, d]) => DAY.test(k) && validDay(d))) as Record<string, DayLog>;
          set({ days, timing: validTiming(v.timing) ? v.timing : { n: 0, sum: 0 }, cardTiming: validTiming(v.cardTiming) ? v.cardTiming : { n: 0, sum: 0 } });
        }
      } catch { /* A broken value only resets the plan's measurements. */ }
      set({ hydrated: true });
    })();
    return loading;
  },
  answered: correct => change(() => {
    const today = localDay(), oldest = addDays(today, -KEEP_DAYS);
    const days = Object.fromEntries(Object.entries(get().days).filter(([d]) => d > oldest));
    const log = days[today] ?? { answered: 0, right: 0 };
    days[today] = { answered: log.answered + 1, right: log.right + (correct ? 1 : 0) };
    set({ days });
  }),
  timed: seconds => change(() => set({ timing: addTiming(get().timing, seconds) })),
  lessonTimed: secondsPerCard => change(() => set({ cardTiming: addTiming(get().cardTiming, secondsPerCard) })),
};
});
