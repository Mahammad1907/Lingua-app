// V2 screens, Bölmə 2 — Faza 2 paket C (S1.sekil; docs/ekran-v2/FAZA2_ISBOLGUSU.md §2). The pilot waits in
// SCREENS_WAITING until the owner accepts it (and unit 2 is switched off anyway, screensPilot.ts). The plan is the task's
// row in docs/ekran-v2/BUTUN_640_TAPSIRIQ_XERITESI.csv; canon (owner, 19 Dec 2026): no Tessa in Bölmə 1–3 — the CSV's
// friend on the phone is Lamir (main) and İlora (review), both with their own recordings of every line.
import type { VoiceTask } from '../designLessonTypes';
import { ex, other } from '../unit1/build';
import type { ScreenOverride } from './index';

/** How speech recognition may write a spoken letter: the letter itself, or its English name as a word (“ef el ex en” —
 *  checked 19 Dec 2026 against the grader; a real phone's recognizer still has to be tried). Only the letters' own names:
 *  “and” / “in” for N stay unknown (“Yoxlanmadı”, never wrong), “xe” stays the X slip below. */
const NAMES: Record<string, string> = { F: 'ef|eff', L: 'el|ell', X: 'ex|eks', N: 'en', M: 'em', S: 'es|ess', B: 'bee', P: 'pee', G: 'gee', C: 'see|cee', W: 'double ?(?:u|you)' };
const letter = (l: string) => (NAMES[l] ? `(?:${l.toLowerCase()}|${NAMES[l]})` : l.toLowerCase());
/** The letters said one by one — the letter or its name (above), any spacing or commas, “It's …” before them allowed. */
export const code = (...letters: string[]) => String.raw`^\s*(?:it'?s\s+|it\s+is\s+)?` + letters.map(letter).join(String.raw`[\s,.-]*`) + String.raw`\s*[.!]?\s*$`;
/** X read as in the Azerbaijani alphabet (“xe”) — the one slip the old card warned about. */
const XE = String.raw`\bxe\b`;

export const shown = (marks: string[]): VoiceTask['shown'] => ({ art: 'codeCard', marks });
export const said = (marks: string[]) => `${marks.join(', ')}.`;

const MAIN = ['F', 'L', 'X', 'N'], REVIEW = ['N', 'F', 'M', 'S'];

// S1.sekil “Şəkildən de” (u2d3a_c04): the old card matched letters to their readings (recognition); now the learner reads
// a code card out on a phone call — only they have the card, the caller cannot see it (production, CSV). The caller
// greets (auto-plays, as S1.cavab), the learner says the four letters, the caller thanks them. The letters stand on the
// card; the task text never lists them, and Kömək's steps never say them before Nümunə.
const codeCall: ScreenOverride = {
  type: 'voice', screen: 'S1.sekil', channel: 'phone', speaker: 'B',
  title: 'Kodu de', why: 'Kartdakı hərfləri bir-bir ingiliscə dedin.',
  hint: 'Hərfləri bir-bir de. X-i Azərbaycan əlifbasındakı kimi oxuma.',
  prompt: '{B} kursun qapısındadır, sənə zəng edir. Kod yalnız səndədir.\nKodu ona ingiliscə de.',
  audio: 'Hello!', reply: 'Thanks!',
  rule: { answers: [said(MAIN)], pattern: code(...MAIN) },
  situation: { who: '{B}', samples: [said(MAIN), `It's ${said(MAIN)}`] },
  shown: shown(MAIN),
  variants: [
    { match: { pattern: XE }, short: 'X ingiliscə “eks” oxunur.', explain: ex(said(MAIN), 'X hərfini Azərbaycan əlifbasındakı kimi oxudun.', 'X — eks; F — ef; L — el; N — en.', 'F, L, M, N, S, X.') },
    other('Kartdakı hərfləri sırası ilə de.', ex(said(MAIN), 'Kodun hərfləri kartdakı sıra ilə deyilir.', 'X — eks; F — ef; L — el; N — en.', 'F, L, M, N, S, X.')),
  ],
  review: {
    screen: 'S1.sekil', channel: 'phone', speaker: 'G',
    title: 'Kodu de', why: 'Kartdakı hərfləri bir-bir ingiliscə dedin.',
    hint: 'Hərfləri bir-bir, kartdakı sıra ilə de.',
    prompt: '{G} sənin binanın qapısındadır, zəng edir. Kod yalnız səndədir.\nKodu ona ingiliscə de.',
    audio: 'Hi!', reply: 'Thank you!',
    rule: { answers: [said(REVIEW)], pattern: code(...REVIEW) },
    situation: { who: '{G}', samples: [said(REVIEW), `It's ${said(REVIEW)}`] },
    shown: shown(REVIEW),
    variants: [
      other('Kartdakı hərfləri sırası ilə de.', ex(said(REVIEW), 'Kodun hərfləri kartdakı sıra ilə deyilir.', 'M — em; F — ef; N — en; S — es.', 'F, L, M, N, S, X.')),
    ],
  },
} as ScreenOverride;

export const unit2PackC: Record<string, ScreenOverride> = {
  u2d3a_c04: codeCall,
};
