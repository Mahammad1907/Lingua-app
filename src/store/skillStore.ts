// Bacarıq sistemi — saved per map lesson (user, 2 Dec 2026): the 4 skill records (src/utils/skills.ts), whether the
// Bacarıq yoxlaması was passed, the last check (so the next one is different) and whether the “Bilik siqnalı” was
// explained once. Own storage key, like the review schedule and the carried tasks.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { addAnswer, needsRefresh, SKILLS, type CheckItem, type LessonSkills, type Skill } from '../utils/skills';

const KEY = '@biltalk_skills';

export interface MapLessonSkills { skills: LessonSkills; checkPassed: boolean; lastCheck?: CheckItem[]; checkAt?: number; checkPercent?: number }
export interface SkillAnswer { skill: Skill; correct: boolean; assisted: boolean }
interface SkillState {
  lessons: Record<string, MapLessonSkills>; signalIntroSeen: boolean; hydrated: boolean;
  load: () => Promise<void>;
  addAnswers: (mapKey: string, answers: SkillAnswer[]) => void;
  saveCheck: (mapKey: string, items: CheckItem[], passed: boolean, percent: number, answers: SkillAnswer[]) => void;
  markSignalIntro: () => void;
}

/** `${unit}-${number}` of a lesson part — the map lesson it belongs to. */
export const mapKeyOf = (l: { unit?: number; number?: number; order: number }) => `${l.unit ?? 1}-${l.number ?? l.order}`;

let writes: Promise<void> = Promise.resolve();
let loading: Promise<void> | undefined;

export const useSkillStore = create<SkillState>((set, get) => {
  const save = () => {
    const snapshot = JSON.stringify({ lessons: get().lessons, signalIntroSeen: get().signalIntroSeen });
    writes = writes.catch(() => {}).then(() => AsyncStorage.setItem(KEY, snapshot));
    void writes.catch(() => {});
  };
  const apply = (cur: MapLessonSkills | undefined, answers: SkillAnswer[], now: number): MapLessonSkills => {
    const skills = { ...(cur?.skills ?? {}) };
    for (const a of answers) skills[a.skill] = addAnswer(skills[a.skill], a.correct, a.assisted, now);
    return { checkPassed: false, ...cur, skills };
  };
  return {
    lessons: {}, signalIntroSeen: false, hydrated: false,
    load: () => loading ??= (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        const saved = raw ? JSON.parse(raw) as { lessons?: Record<string, MapLessonSkills>; signalIntroSeen?: boolean } : {};
        set(s => ({ lessons: { ...(saved.lessons ?? {}), ...s.lessons }, signalIntroSeen: s.signalIntroSeen || Boolean(saved.signalIntroSeen), hydrated: true }));
      } catch { set({ hydrated: true }); }
    })(),
    addAnswers: (mapKey, answers) => {
      if (!answers.length) return;
      set(s => ({ lessons: { ...s.lessons, [mapKey]: apply(s.lessons[mapKey], answers, Date.now()) } })); save();
    },
    saveCheck: (mapKey, items, passed, percent, answers) => {
      const now = Date.now();
      set(s => {
        const next = apply(s.lessons[mapKey], answers, now);
        // A pass is never taken away by a weaker later check.
        return { lessons: { ...s.lessons, [mapKey]: { ...next, checkPassed: next.checkPassed || passed, lastCheck: items, checkAt: now, checkPercent: percent } } };
      });
      save();
    },
    markSignalIntro: () => { if (!get().signalIntroSeen) { set({ signalIntroSeen: true }); save(); } },
  };
});

/** True when any skill of the map lesson has faded enough to need a refresh. */
export const lessonFaded = (rec: MapLessonSkills | undefined, now = Date.now()) => SKILLS.some(k => needsRefresh(rec?.skills[k], now));
