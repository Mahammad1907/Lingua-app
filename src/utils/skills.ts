// Bacarıq sistemi (user, 2 Dec 2026) — pure logic, no screens yet (the screens wait for the mockup approval).
// • Every task trains one of 4 skills: Dinləmə, Danışıq, Oxu, Yazı. The ring around a map lesson is split into these 4.
// • A map lesson has 3 levels: Öyrənilir → Bacarır (all parts done) → Möhkəm (Bacarıq yoxlaması passed, ≥70 %).
// • Bacarıq yoxlaması: open from the start (a strong learner may take it without the parts); questions come from the
//   lesson's parts and pool, the learner's earlier mistakes first, never the same set twice in a row; each skill is
//   scored on its own.
// • Memory strength: a skill not practised for a while fades on the ring; the daily review fills it again.
import type { DesignLesson, DesignTask } from '../data/designLessonTypes';

export type Skill = 'listening' | 'speaking' | 'reading' | 'writing';
export const SKILLS: Skill[] = ['listening', 'speaking', 'reading', 'writing'];
export const SKILL_LABEL: Record<Skill, string> = { listening: 'Dinləmə', speaking: 'Danışıq', reading: 'Oxu', writing: 'Yazı' };

export type Mastery = 'learning' | 'able' | 'solid';
export const MASTERY_LABEL: Record<Mastery, string> = { learning: 'Öyrənilir', able: 'Bacarır', solid: 'Möhkəm' };

/** Pass mark of Bacarıq yoxlaması — the same as the section exam (docs/BIRTALK.md §2.7). */
export const CHECK_PASS = 70;
/** Questions per skill in one Bacarıq yoxlaması (a skill the lesson does not train is left out). */
export const CHECK_PER_SKILL = 2;

/** Which skill a task trains. “Dinlə və təkrarla” is speaking (pronunciation), not listening evidence. */
export function skillOf(task: DesignTask): Skill {
  switch (task.type) {
    case 'voice': return 'speaking';
    case 'two': return 'writing';
    case 'write':
      // Letter tiles and the keypad only check what was heard; typed words and word tiles are writing.
      if (task.audio && (task.letters || task.keypad)) return 'listening';
      return 'writing';
    case 'choice': case 'drag': case 'profile':
      // L1 “Kimə?” (V2): the lines are heard from the people at the table (give), not from one recording.
      // L1 “Hazırla”: the order is heard (the dialog's text is hidden until the check).
      return task.audio || (task.type === 'choice' && (task.give || task.prepare)) ? 'listening' : 'reading';
    case 'match': return 'reading';
    default: return 'reading';
  }
}

const isTask = (c: DesignLesson['cards'][number]): c is Extract<DesignLesson['cards'][number], DesignTask> =>
  ['choice', 'write', 'two', 'voice', 'match', 'drag', 'profile'].includes(c.type);

/** The skills a map lesson (all its parts) trains, with how many tasks each. */
export function lessonSkills(parts: DesignLesson[]): Record<Skill, number> {
  const out: Record<Skill, number> = { listening: 0, speaking: 0, reading: 0, writing: 0 };
  // Pool tasks count too (they come in the check and the review), except pool voice tasks, which never come.
  for (const l of parts) for (const c of [...l.cards, ...(l.pool ?? [])]) if (isTask(c) && (c.type !== 'voice' || l.cards.includes(c))) out[skillOf(c)]++;
  return out;
}

// ── Score and memory ──────────────────────────────────────────────────────────────────────────────────────────────
/** One skill of one map lesson: answers counted on the first try (a Kömək answer counts half), last practice time. */
export interface SkillRecord { right: number; total: number; at: number }
export type LessonSkills = Partial<Record<Skill, SkillRecord>>;

export function addAnswer(rec: SkillRecord | undefined, correct: boolean, assisted: boolean, now: number): SkillRecord {
  const r = rec ?? { right: 0, total: 0, at: now };
  return { right: r.right + (correct ? (assisted ? 0.5 : 1) : 0), total: r.total + 1, at: now };
}

const DAY = 24 * 60 * 60 * 1000;
/** No fading for the first week after practice. */
export const FADE_AFTER_DAYS = 7;
/** After that, half of the fill is lost every 21 days … */
export const FADE_HALF_DAYS = 21;
/** … but the ring never drops below 40 % of what was earned (the knowledge is not gone, it needs a refresh). */
export const FADE_FLOOR = 0.4;

/** 0–1: how full this skill's quarter of the ring is now. */
export function skillFill(rec: SkillRecord | undefined, now: number): number {
  if (!rec || rec.total === 0) return 0;
  const earned = rec.right / rec.total;
  const idle = (now - rec.at) / DAY - FADE_AFTER_DAYS;
  if (idle <= 0) return earned;
  return earned * Math.max(FADE_FLOOR, Math.pow(0.5, idle / FADE_HALF_DAYS));
}

/** True when a skill has faded enough to be offered in Gündəlik təkrar (below 80 % of what was earned). */
export function needsRefresh(rec: SkillRecord | undefined, now: number): boolean {
  if (!rec || rec.total === 0) return false;
  return skillFill(rec, now) < 0.8 * (rec.right / rec.total);
}

/** Level of a map lesson. */
export function masteryOf(state: { partsDone: number; parts: number; checkPassed: boolean }): Mastery {
  if (state.checkPassed) return 'solid';
  if (state.parts > 0 && state.partsDone >= state.parts) return 'able';
  return 'learning';
}

/** A passed Bacarıq yoxlaması taken without the parts counts the parts as done (user, 2 Dec 2026). */
export const partsDoneAfterCheck = (parts: number, partsDone: number, passed: boolean) => (passed ? parts : partsDone);

// ── Siqnal (user, 2 Dec 2026): how well a lesson is known, as 0–4 signal bars ─────────────────────────────────────────
// 0 not started · 1 started (<50 %) · 2 half or more · 3 all parts done · 4 Bacarıq yoxlaması passed.
// The signal weakens by one bar when the lesson needs a refresh (not practised for a while, see needsRefresh);
// Gündəlik təkrar brings it back. Never below 1 once started.
export type Signal = 0 | 1 | 2 | 3 | 4;
export const SIGNAL_LABEL: Record<Signal, string> = { 0: 'Siqnal yoxdur', 1: 'Zəif siqnal', 2: 'Orta siqnal', 3: 'Yaxşı siqnal', 4: 'Güclü siqnal' };
export function signalOf(s: { percent: number; checkPassed: boolean; faded?: boolean }): Signal {
  const base: Signal = s.checkPassed ? 4 : s.percent >= 100 ? 3 : s.percent >= 50 ? 2 : s.percent > 0 ? 1 : 0;
  return (s.faded && base > 1 ? base - 1 : base) as Signal;
}

// ── Bacarıq yoxlaması ────────────────────────────────────────────────────────────────────────────────────────────────
export interface CheckItem { lessonId: string; taskId: string; skill: Skill; version: 'main' | 'review' }

/**
 * Picks the questions: up to CHECK_PER_SKILL per skill the lesson trains. Order of preference inside a skill:
 * 1) tasks the learner got wrong before (`mistakes`, lessonId::taskId), 2) tasks not asked in the last check,
 * 3) the rest. Pool tasks take part like lesson tasks. A task asked last time comes back in its other version.
 */
export function buildSkillCheck(parts: DesignLesson[], opts: { mistakes?: string[]; lastCheck?: CheckItem[]; rnd?: () => number } = {}): CheckItem[] {
  const rnd = opts.rnd ?? Math.random;
  const mistakes = new Set(opts.mistakes ?? []);
  const last = new Map((opts.lastCheck ?? []).map(i => [`${i.lessonId}::${i.taskId}`, i.version]));
  const all: CheckItem[] = [];
  const hasReview = new Set<string>();
  for (const l of parts) for (const c of [...l.cards, ...(l.pool ?? [])]) {
    // Pool voice tasks are left out, as in the daily review (DesignLesson.tsx).
    if (!isTask(c) || (c.type === 'voice' && !l.cards.includes(c))) continue;
    all.push({ lessonId: l.id, taskId: c.id, skill: skillOf(c), version: 'main' });
    if ((c as { review?: unknown }).review) hasReview.add(`${l.id}::${c.id}`);
  }
  const out: CheckItem[] = [];
  for (const skill of SKILLS) {
    const items = all.filter(i => i.skill === skill).map(i => ({ i, r: rnd() }));
    const rank = (x: CheckItem) => (mistakes.has(`${x.lessonId}::${x.taskId}`) ? 0 : last.has(`${x.lessonId}::${x.taskId}`) ? 2 : 1);
    items.sort((a, b) => rank(a.i) - rank(b.i) || a.r - b.r);
    for (const { i } of items.slice(0, CHECK_PER_SKILL)) {
      const key = `${i.lessonId}::${i.taskId}`;
      const before = last.get(key);
      const version = !hasReview.has(key) ? 'main' : before === 'main' ? 'review' : before === 'review' ? 'main' : (rnd() < 0.5 ? 'main' : 'review');
      out.push({ ...i, version });
    }
  }
  // Mixed order, but never two tasks of the same skill in a row when it can be avoided.
  const shuffled = out.map(i => ({ i, r: rnd() })).sort((a, b) => a.r - b.r).map(x => x.i);
  for (let k = 1; k < shuffled.length; k++) {
    if (shuffled[k].skill !== shuffled[k - 1].skill) continue;
    const j = shuffled.findIndex((x, n) => n > k && x.skill !== shuffled[k].skill);
    if (j > 0) [shuffled[k], shuffled[j]] = [shuffled[j], shuffled[k]];
  }
  return shuffled;
}

export interface CheckResult { percent: number; passed: boolean; perSkill: Partial<Record<Skill, { right: number; total: number }>> }

/** `answers`: taskId → right (first try, no Kömək in the check). */
export function scoreSkillCheck(items: CheckItem[], answers: Record<string, boolean>): CheckResult {
  const perSkill: CheckResult['perSkill'] = {};
  let right = 0;
  for (const i of items) {
    const s = (perSkill[i.skill] ??= { right: 0, total: 0 });
    s.total++;
    if (answers[i.taskId]) { s.right++; right++; }
  }
  const percent = items.length ? Math.round((right / items.length) * 100) : 0;
  // ≥70 % overall AND at least one right answer in every skill that was asked (user, 2 Dec 2026).
  const everySkill = Object.values(perSkill).every(s => s!.right > 0);
  return { percent, passed: percent >= CHECK_PASS && everySkill, perSkill };
}
