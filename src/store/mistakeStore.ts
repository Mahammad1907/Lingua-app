// Error kinds per learner (docs/AGILLI_OYRENIM.md §1, 9 Dec 2026): how each kind of mistake goes over time.
// Kept apart from lesson progress and grading: it never changes a score, it only feeds review and the plan.
// Only independent answers count: a lesson's first answer and a daily-review answer (both say what the learner can do
// alone today). Not Köməklə, not the end-of-lesson retry, not carried tasks; unverified never reaches it.
// Drag, profile and match cards record the first wrong slot's kind only (the one the explanation shows).
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { addKindAnswer, isErrorKind, type ErrorKind, type KindStat } from '../utils/errorKinds';

const KEY = '@birtalk_mistakes_v1';

interface MistakeState {
  stats: Record<string, KindStat>; hydrated: boolean;
  load: () => Promise<void>;
  /** One graded answer: `practised` = kinds the task practises, `wrongKind` = the mistake's kind (if wrong and known). */
  record: (practised: ErrorKind[], correct: boolean, wrongKind?: ErrorKind) => void;
}

const valid = (v: unknown): v is KindStat => {
  const s = v as KindStat;
  return Boolean(s) && typeof s.right === 'number' && typeof s.wrong === 'number' && typeof s.at === 'number' && (s.last === 'right' || s.last === 'wrong');
};

let loading: Promise<void> | undefined;

export const useMistakeStore = create<MistakeState>((set, get) => ({
  stats: {}, hydrated: false,
  load: () => {
    if (get().hydrated) return Promise.resolve();
    loading ??= (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        const v: unknown = raw ? JSON.parse(raw) : null;
        if (v && typeof v === 'object') {
          const stored = Object.fromEntries(Object.entries(v as Record<string, unknown>).filter(([k, s]) => isErrorKind(k) && valid(s))) as Record<string, KindStat>;
          set({ stats: { ...stored, ...get().stats } });
        }
      } catch { /* A broken value only resets the error-kind history. */ }
      set({ hydrated: true });
    })();
    return loading;
  },
  // Waits for the stored history first, so an answer given before anything loaded never overwrites it.
  record: (practised, correct, wrongKind) => {
    if (!practised.length && !wrongKind) return;
    const now = Date.now();
    void get().load().then(() => {
      set(s => ({ stats: addKindAnswer(s.stats, practised, correct, wrongKind, now) }));
      void AsyncStorage.setItem(KEY, JSON.stringify(get().stats)).catch(() => {});
    });
  },
}));
