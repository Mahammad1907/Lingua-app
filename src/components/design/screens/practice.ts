// V2 “Yenidən cəhd et” — immediate practice after the first wrong answer (owner decision 6, QERARLAR.md; R1_plan frames
// R1_08–R1_10; Codex R1 answer, 16 Dec 2026). Kept out of DesignLesson.tsx (Codex: the six screens' states must not all
// grow inside it). The rules:
//  • First wrong: the verdict is stored as before (recordTask, mistakes, the end-of-lesson retry). The panel gives the
//    direction only — no answer, no “Mənə başa sal”, no green/red on the board. Main button “Yenidən cəhd et”.
//  • Practice: the board starts empty again (notes in a new order), Kömək is closed. The answer is graded with the same
//    grader but never stored: no XP, no mistake record, no word memory, no retry queue, no error buzz.
//  • Practice right: “Düzgündür” + “Bu, məşqdir. Nəticən dəyişmir.” Practice wrong: the grey “Doğru yer buradır” panel —
//    now the answer and the full explanation are shown, and the board shows the right places.
import { useState } from 'react';
import type { DesignTask, ScreenMode } from '../../../data/designLessonTypes';
import { SHEET_SEP } from '../../../utils/designLesson';

/** 0: no practice · 1: the practice attempt is on screen · 2: the practice answer was checked. */
export type PracticeStage = 0 | 1 | 2;

export function usePractice() {
  const [stage, setStage] = useState<PracticeStage>(0);
  return { stage, start: () => setStage(1), answered: () => setStage(2), reset: () => setStage(0) };
}

export const PRACTICE_NOTE = 'Bu, məşqdir. Nəticən dəyişmir.';

/** A V2 screen's first wrong answer leads to practice only where a second chance means something: a lesson's own first
 *  try — not the end-of-lesson retry, the daily review, an exam, Bacarıq yoxlaması, nor a carried / mixed task from an
 *  earlier lesson (those have no retry round, so “Davam et” would leave the learner without the answer; review
 *  16 Dec 2026). Elsewhere the wrong panel shows the answer as usual. */
export const offersPractice = (task: DesignTask, o: { reviewing: boolean; reviewMode: boolean; exam: boolean; skillCheck: boolean; carried: boolean }) =>
  Boolean(task.screen && PRACTICE[task.screen]) && !o.reviewing && !o.reviewMode && !o.exam && !o.skillCheck && !o.carried;

/** Which V2 screens offer the practice try — said for every screen, never by default (Codex W1-2, risk 9: S2's action
 *  mistakes and S3's turn retries have their own rules). A new screen mode must be added here (the type demands it). */
export const PRACTICE: Record<ScreenMode, boolean> = { 'R1.kime': true, 'R1.cavabsiz': true, 'W1.sesli': true, 'W1.cavab': true, 'W1.qaralama': true, 'L1.kime': true,
  // S1 uses the Situasiya retry (the first verdict stays, the retry is practice); S3 retries a turn inside the dialogue
  // (src/utils/screens/dialogue.ts); S2's wrong action is practice inside its own flow (src/utils/screens/askAct.ts).
  'S1.cavab': false, 'S1.basla': false, 'S1.novbe': false, 'S3.budaq': false, 'S2.hazirla': false,
  // L1 “Hazırla” (Faza 1): as L1 “Kimə?” — the counter starts again, a practice miss puts the right things on the tray.
  'L1.hazirla': true,
  // Faza 2 (package A): L1 “Tap” as L1 “Kimə?”; L1 “Qeyd et” as the W1 written screens.
  'L1.tap': true,
  'L1.qeyd': true,
  'L1.ferq': true, 'L1.qerar': true,
  // R1 “Hara / hansı” (Faza 2): as R1 “Cavabsız qalan” — the reply goes back to its place, a practice miss marks the comment.
  'R1.hara': true,
  // R1 “Son vəziyyət” (Faza 2): a practice miss puts the right thing on the tray.
  'R1.son': true,
  // Faza 2 W1: a written message in a chat practises like W1.cavab; the two-field screens (W1.iki thread, W1.forma)
  // keep the old two-field flow, which has no practice try.
  'W1.ilk': true, 'W1.sekil': true, 'W1.xeber': true, 'W1.iki': false, 'W1.forma': false,
  // Faza 2 paket E: S2.sec / S2.qeyd — as S2.hazirla (the wrong act is practice inside askAct).
  'S2.sec': false, 'S2.qeyd': false,
  'S1.ozun': false, 'S1.sekil': false, 'S3.temir': false, 'S3.baslat': false };

/** The learner's sentence with the checker's spelling fixes (“im fine” → “I'm fine”), to be read aloud as a model. */
export function fixSpelling(text: string, fixes?: { before: string; after: string }[]): string {
  // Whole words only (“im” → “I'm” must not turn “time” into “tI'me”), case-insensitive.
  const esc = (w: string) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return (fixes ?? []).reduce((t, f) => f.before ? t.replace(new RegExp(`(^|[^\\w'])${esc(f.before)}(?![\\w'])`, 'gi'), (_m, pre: string) => pre + f.after) : t, text);
}

/** The right answer put on the board (“Doğru yer buradır”). */
export function revealed(task: DesignTask): { pairs?: Record<string, string>; choice?: string } {
  if (task.type === 'drag') return { pairs: { ...task.answers } };
  // L1 “Hazırla”: the ordered things on the tray (the picks are kept as the order sheet keeps its ticks).
  if (task.type === 'choice' && task.prepare) return { choice: task.prepare.answers.join(SHEET_SEP) };
  if (task.type === 'choice') return { choice: task.answer };
  return {};
}

/** The answer line of “Doğru yer buradır”: every guest with its note (the grader's line names only the first wrong one). */
export const answerLine = (task: DesignTask, fallback?: string) =>
  task.type === 'drag' && task.guests ? task.people.map(p => `${p.label ?? p.id} — ${task.answers[p.id]}`).join('; ') : fallback;

/** Notes in a new order for the practice try (R1_09: all notes come back mixed, so their old places tell nothing). */
export const practiceOrder = <T,>(list: T[]) => list.length < 2 ? list : [...list.slice(1), list[0]];
