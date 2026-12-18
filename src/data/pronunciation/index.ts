// Shared pronunciation base, English (docs/telaffuz/STANDART_EN.md, BAZA_VE_YOXLAMA_PLANI.md; owner approved 18 Dec 2026).
// One word or phrase = one reading, everywhere. Lessons do not write their own readings any more: withPronunciation puts
// the base's reading (and the word's IPA) on every Yeni söz card, vocabulary entry and Dinlə-təkrarla card when the lesson
// list is built (designLessons.ts). The readings still written inside lesson files are old data and are not shown.
// scripts/check-pronunciation.cjs: every shown word/phrase has an entry, the entries follow the standard.
import base from './en.json';
import type { DesignLesson } from '../designLessonTypes';
import { pronKey } from './key';

export interface PronWord { ipa?: string; reading: string; alts?: string[]; status: string; sources?: string[] }
export interface PronPhrase { reading: string; stress?: string; status: string }
export const pronunciationBase = base as { lang: string; accent: string; standard: string; letters: Record<string, string>; words: Record<string, PronWord>; phrases: Record<string, PronPhrase> };
export { pronKey };

/** The base's reading of a word or phrase as written in a lesson (end mark ? or ! kept as the lesson writes it). */
export function readingOf(text: string): string | undefined {
  const k = pronKey(text);
  const found = pronunciationBase.phrases[k]?.reading ?? pronunciationBase.words[k]?.reading;
  if (!found) return undefined;
  const end = text.trim().match(/[?!]$/)?.[0] ?? '';
  return found.endsWith('?') || found.endsWith('!') ? found : found + end;
}
/** The base's IPA of a single word. */
export const ipaOf = (text: string) => pronunciationBase.words[pronKey(text)]?.ipa;
/** The base's stress mark for a Dinlə-təkrarla phrase, when it corrects the lesson's own. */
export const stressOf = (text: string) => pronunciationBase.phrases[pronKey(text)]?.stress;

const partsReading = (word: string, old?: string) => {
  const ws = word.split(/\s*·\s*/), olds = (old ?? '').split(/\s*·\s*/);
  return ws.map((w, i) => readingOf(w) ?? (olds.length === ws.length ? olds[i] : undefined) ?? '').join(' · ') || old;
};
const partsIpa = (word: string, old: string) => {
  const ws = word.split(/\s*·\s*/), olds = old.split(/\s*·\s*/);
  if (olds.length !== ws.length) return old;
  return ws.map((w, i) => ipaOf(w) ?? olds[i]).join(' · ');
};

/** Puts the base's readings on one card (and its review), recursively; returns the same object when nothing changes. */
function fixCard<T>(card: T, parentAudio?: string): T {
  if (!card || typeof card !== 'object') return card;
  const c = card as any;
  let out = c;
  const set = (k: string, v: unknown) => { if (c[k] !== v) { if (out === c) out = { ...c }; out[k] = v; } };
  if (c.type === 'word' && typeof c.word === 'string') {
    set('reading', partsReading(c.word, c.reading));
    if (typeof c.pronunciation === 'string') set('pronunciation', partsIpa(c.word, c.pronunciation));
  }
  const audio = typeof c.audio === 'string' ? c.audio : parentAudio;
  if (c.repeat && audio) {
    const r = { ...c.repeat, reading: readingOf(audio) ?? c.repeat.reading, stress: stressOf(audio) ?? c.repeat.stress };
    if (r.reading !== c.repeat.reading || r.stress !== c.repeat.stress) set('repeat', r);
  }
  if (c.review) { const rv = fixCard(c.review, audio); if (rv !== c.review) set('review', rv); }
  return out;
}

export function withPronunciation(lesson: DesignLesson): DesignLesson {
  const cards = lesson.cards.map(c => fixCard(c));
  const pool = lesson.pool?.map(c => fixCard(c));
  const vocabulary = lesson.vocabulary.map(v => {
    const reading = readingOf(v.word) ?? v.reading, pronunciation = partsIpa(v.word, v.pronunciation);
    return reading === v.reading && pronunciation === v.pronunciation ? v : { ...v, reading, pronunciation };
  });
  return { ...lesson, cards, ...(pool ? { pool } : {}), vocabulary };
}
