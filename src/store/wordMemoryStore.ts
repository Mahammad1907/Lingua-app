// Söz yaddaşı (docs/AGILLI_OYRENIM.md §2): one review item per Lüğətim word (rules in src/utils/wordMemory.ts).
// Own storage key: it never touches Lüğətim, the lesson snapshot or the task review schedule.
// Every change waits for the stored items first, so a change made before loading never overwrites them.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { localDay } from '../utils/rewards';
import { isWordItem, lapseWords, peekWord, registerWords, testWord, wordItemKey, type WordItem } from '../utils/wordMemory';

const KEY = '@birtalk_word_memory_v1';

interface WordMemoryState {
  items: Record<string, WordItem>; hydrated: boolean;
  load: () => Promise<void>;
  /** Words Lüğətim got (taught now, or held from before): they enter the memory once. */
  register: (words: { word: string; lessonId: string }[]) => void;
  /** Lüğətim test answers (word texts). */
  tested: (right: string[], wrong: string[]) => void;
  /** The learner looked a word's meaning up (word text). */
  peeked: (word: string) => void;
  /** An independent wrong answer tied to these words (src/utils/wordMemory.ts wordsOfMistake). */
  lapsed: (words: readonly string[]) => void;
  resetAll: () => void;
}

let loading: Promise<void> | undefined;
let writes: Promise<void> = Promise.resolve();

export const useWordMemoryStore = create<WordMemoryState>((set, get) => {
  const save = () => {
    const snapshot = JSON.stringify(get().items);
    writes = writes.catch(() => {}).then(() => AsyncStorage.setItem(KEY, snapshot));
    void writes.catch(() => {});
  };
  // A storage read that failed leaves the memory unloaded: the change is dropped, never saved over the stored items.
  // (A dropped registration is made up at the next start: Lüğətim's load registers every word it holds.)
  const mutate = (change: (items: Record<string, WordItem>, today: string) => Record<string, WordItem>) => {
    get().load().then(() => {
      const items = get().items, next = change(items, localDay());
      if (next === items) return;
      set({ items: next }); save();
    }, () => {});
  };
  return {
    items: {}, hydrated: false,
    load: () => {
      if (get().hydrated) return Promise.resolve();
      loading ??= (async () => {
        let raw: string | null;
        try { raw = await AsyncStorage.getItem(KEY); } catch (error) { loading = undefined; throw error; } // try again next time
        try {
          const v: unknown = raw ? JSON.parse(raw) : null;
          if (v && typeof v === 'object') {
            const stored = Object.fromEntries(Object.entries(v as Record<string, unknown>).filter(([k, i]) => isWordItem(i) && i.key === k)) as Record<string, WordItem>;
            set({ items: { ...stored, ...get().items } });
          }
        } catch { /* A broken value (not a failed read) only resets the word memory. */ }
        set({ hydrated: true });
      })();
      return loading;
    },
    register: words => { if (words.length) mutate((items, today) => registerWords(items, words, today)); },
    tested: (right, wrong) => mutate((items, today) => {
      let next = items;
      for (const [list, ok] of [[right, true], [wrong, false]] as const) for (const w of list) {
        const item = next[wordItemKey(w)];
        if (!item) continue;
        const graded = testWord(item, ok, today);
        if (graded !== item) next = { ...next, [item.key]: graded };
      }
      return next;
    }),
    peeked: word => mutate((items, today) => {
      const item = items[wordItemKey(word)];
      if (!item) return items;
      const seen = peekWord(item, today);
      return seen === item ? items : { ...items, [item.key]: seen };
    }),
    lapsed: words => { if (words.length) mutate((items, today) => lapseWords(items, words, today)); },
    resetAll: () => mutate(() => ({})),
  };
});
