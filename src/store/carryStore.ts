// Tasks answered wrong twice in a lesson (first try and the end-of-lesson retry) come back at the start of the next
// lessons as “Keçən dərsdə səhv etmişdin” (28 Nov 2026, user). At most 2 per lesson, in the other version each time,
// gone after a correct answer or after 3 lessons. Own storage key, like the review schedule.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

const KEY = '@biltalk_carry';
export const CARRY_PER_LESSON = 2;
export const CARRY_MAX_TIMES = 3;

export interface CarryItem { lessonId: string; taskId: string; version: 'main' | 'review'; times: number; added: number }
interface CarryState {
  items: Record<string, CarryItem>; hydrated: boolean;
  /** Old words missed on the “Sürətli təkrar” stones (key → times); they come first next time. */
  wordMisses: Record<string, number>;
  missWord: (key: string) => void;
  hitWord: (key: string) => void;
  load: () => Promise<void>;
  /** After a lesson: a task that was wrong twice. `version` is the one to show next time. */
  add: (lessonId: string, taskId: string, version: 'main' | 'review') => void;
  /** The carried task was answered in another lesson. */
  answered: (key: string, correct: boolean) => void;
  /** Up to CARRY_PER_LESSON items for a lesson (never its own tasks), oldest first. */
  pick: (lessonId: string) => CarryItem[];
}
export const carryKey = (lessonId: string, taskId: string) => `${lessonId}::${taskId}`;

let writes: Promise<void> = Promise.resolve();
let loading: Promise<void> | undefined;

export const useCarryStore = create<CarryState>((set, get) => {
  const save = () => {
    const snapshot = JSON.stringify({ items: get().items, wordMisses: get().wordMisses });
    writes = writes.catch(() => {}).then(() => AsyncStorage.setItem(KEY, snapshot));
    void writes.catch(() => {});
  };
  return {
    items: {}, hydrated: false, wordMisses: {},
    load: () => loading ??= (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        const saved = raw ? JSON.parse(raw) as { items?: Record<string, CarryItem>; wordMisses?: Record<string, number> } : {};
        set(s => ({ items: { ...(saved.items ?? {}), ...s.items }, wordMisses: { ...(saved.wordMisses ?? {}), ...s.wordMisses }, hydrated: true }));
      } catch { set({ hydrated: true }); }
    })(),
    add: (lessonId, taskId, version) => {
      set(s => ({ items: { ...s.items, [carryKey(lessonId, taskId)]: { lessonId, taskId, version, times: 0, added: Date.now() } } }));
      save();
    },
    answered: (key, correct) => {
      const item = get().items[key]; if (!item) return;
      const times = item.times + 1;
      set(s => {
        const items = { ...s.items };
        if (correct || times >= CARRY_MAX_TIMES) delete items[key];
        else items[key] = { ...item, times, version: item.version === 'main' ? 'review' : 'main' };
        return { items };
      });
      save();
    },
    missWord: key => { set(s => ({ wordMisses: { ...s.wordMisses, [key]: (s.wordMisses[key] ?? 0) + 1 } })); save(); },
    hitWord: key => {
      if (!get().wordMisses[key]) return;
      set(s => { const w = { ...s.wordMisses }; w[key] -= 1; if (w[key] <= 0) delete w[key]; return { wordMisses: w }; }); save();
    },
    pick: lessonId => Object.values(get().items).filter(i => i.lessonId !== lessonId)
      .sort((a, b) => a.added - b.added).slice(0, CARRY_PER_LESSON),
  };
});
