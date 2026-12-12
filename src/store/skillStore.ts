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

/** Saved data + answers given before it loaded: skills add up, a pass stays a pass, the newest check is kept. */
function mergeLessons(saved: Record<string, MapLessonSkills>, mem: Record<string, MapLessonSkills>): Record<string, MapLessonSkills> {
  const out = { ...saved };
  for (const [k, m] of Object.entries(mem)) {
    const s = saved[k]; if (!s) { out[k] = m; continue; }
    const skills = { ...s.skills };
    for (const [sk, r] of Object.entries(m.skills) as [Skill, NonNullable<LessonSkills[Skill]>][]) {
      const a = skills[sk]; skills[sk] = a ? { right: a.right + r.right, total: a.total + r.total, at: Math.max(a.at, r.at) } : r;
    }
    const newer = (m.checkAt ?? 0) >= (s.checkAt ?? 0) ? m : s;
    out[k] = { skills, checkPassed: s.checkPassed || m.checkPassed, lastCheck: newer.lastCheck, checkAt: newer.checkAt, checkPercent: newer.checkPercent };
  }
  return out;
}

let writes: Promise<void> = Promise.resolve();
let loading: Promise<void> | undefined;

export const useSkillStore = create<SkillState>((set, get) => {
  const save = () => {
    // Never write before the saved data is loaded and merged (it would overwrite it).
    if (!get().hydrated) { void get().load().then(save); return; }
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
        set(s => ({ lessons: mergeLessons(saved.lessons ?? {}, s.lessons), signalIntroSeen: s.signalIntroSeen || Boolean(saved.signalIntroSeen), hydrated: true }));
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
