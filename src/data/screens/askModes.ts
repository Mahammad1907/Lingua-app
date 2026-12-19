// Faza 2 (paket E, 19 Dec 2026; FAZA2_ISBOLGUSU.md §2): the S2 modes “Soruş və seç” (S2.sec) and “Soruş və qeyd et”
// (S2.qeyd) over old voice cards. The ask / answer turn is S2.hazirla's (useS2Act, askAct.ts: one result, the first
// graded question); the old card's rule, examples, hint and explanations stay word for word (nothing new is graded).
// What is new: the partner answers (a recording that already exists, in the pictured person's own voice) and the learner
// acts on it — gives the card the answer names, or writes down the letters heard. The act is practice only (no XP).
// Every pilot waits in SCREENS_WAITING until the owner accepts the phase. The lesson files stay as they are.
import { lesson3 } from '../unit1/lesson3';
import { lesson4Part2 } from '../unit2/lesson4';
import type { DesignLesson, VoiceTask } from '../designLessonTypes';
import type { ScreenOverride } from './index';

type OldVoice = VoiceTask & { review: Omit<VoiceTask, 'id' | 'number' | 'type'> };
const oldCard = (lesson: DesignLesson, id: string) => lesson.cards.find(c => c.id === id) as OldVoice;
/** The graded part of the old card (main or review), word for word. */
const graded = (c: Pick<VoiceTask, 'title' | 'why' | 'hint' | 'rule' | 'variants'>) => ({ title: c.title, why: c.why, hint: c.hint, rule: c.rule, variants: c.variants });

/** S2.sec d3_c10 (Bölmə 1 Dərs 3, “Adını soruş”): at the party (R1 d4_c02's room) a woman the learner does not know says
 *  “Hi!”; the learner asks her name, she answers (“I'm Nora…” — the bun face is Nora, one face one person) and the learner
 *  gives her the right name card. Before the answer she is “Yeni tanış”: her name is the answer. The cards carry only the
 *  existing cast's names (BIRTALK §16a: no Ali / Murad; the Kafe işçisi has no personal name). Review: the first day at the
 *  course, the same Nora (open question for the owner: no other face may be given a name — see the report). */
function askName(): ScreenOverride {
  const old = oldCard(lesson3, 'd3_c10');
  const act = (place: 'party' | 'course', options: string[], done: string) => ({
    partner: { art: 'bun' as const, label: 'Yeni tanış' }, place, opener: 'Hi!',
    answer: "I'm Nora. Nice to meet you!", thanks: 'Nice to meet you.', repair: 'Hi!',
    // “Thanks” is not taught by Dərs 3 (check-taught, 19 Dec 2026): her taught line in her own recorded voice. TEMPORARY —
    // it repeats her answer; the owner decides (a smile with no line, or another taught line) — docs/YOXLAMA_VE_ISLER.md.
    pick: { options, right: 'Nora' },
    steps: { listen: 'Dinlə: yeni tanış nə deyir?', prepare: 'Dinlədin. İndi onun kartını ver.', done },
  });
  return {
    type: 'voice', screen: 'S2.sec', channel: 'face', voice: 'strangerF', ...graded(old),
    prompt: 'Ziyafətdə ad kartları qarışıb.\nYeni tanışın adını öyrən və kartını ona ver.',
    act: act('party', ['{NE:G}', 'Nora', '{NE:B}'], 'Yeni tanış kartını aldı.'),
    review: {
      screen: 'S2.sec', channel: 'face', voice: 'strangerF', ...graded({ ...old, ...old.review }),
      prompt: 'Kursun ilk günüdür, hamıya ad kartı verilir.\nYanındakı qızın adını öyrən və kartını ona ver.',
      act: act('course', ['Nora', '{NE:B}', '{NE:G}'], 'Yeni tanış kartını aldı.'),
    },
  };
}

/** S2.qeyd u2d4_c12 (Bölmə 2 Dərs 4, “Hərf-hərf soruş”): at the office the new colleague (the glasses face — the same
 *  “Həmkarın” as S1 u6d4_c08@review) says where she is from; the learner asks her to spell it and writes the city on the
 *  list. Review: at the course Nora says her last name (open question for the owner: Nora's last name is Guliyeva). */
function askSpell(): ScreenOverride {
  const old = oldCard(lesson4Part2, 'u2d4_c12');
  return {
    type: 'voice', screen: 'S2.qeyd', channel: 'face', voice: 'strangerF', ...graded(old),
    prompt: 'Ofisdə yeni həmkarın haradan olduğunu deyir. O şəhərin yazılışını bilmirsən.\nŞəhəri siyahıya düz yazmalısan.',
    act: {
      partner: { art: 'glasses', label: 'Həmkarın' }, place: 'office', opener: "It's Tbilisi.",
      answer: "It's T-B-I-L-I-S-I.", thanks: 'Thanks!', repair: 'Sorry?',
      note: { label: 'Şəhər', answer: 'Tbilisi' },
      steps: { listen: 'Dinlə: həmkarın nə deyir?', prepare: 'Dinlədin. İndi şəhəri yaz.', done: 'Şəhər siyahıdadır.' },
    },
    review: {
      screen: 'S2.qeyd', channel: 'face', voice: 'strangerF', ...graded({ ...old, ...old.review }),
      prompt: 'Kursda Nora soyadını deyir. Onun yazılışını bilmirsən.\nSoyadı siyahıya düz yazmalısan.',
      act: {
        partner: { art: 'bun', label: 'Nora' }, place: 'course', opener: "It's Guliyeva.",
        answer: "It's G-U-L-I-Y-E-V-A.", thanks: 'Thanks!', repair: 'Sorry?',
        note: { label: 'Soyad', answer: 'Guliyeva' },
        steps: { listen: 'Dinlə: Nora nə deyir?', prepare: 'Dinlədin. İndi soyadı yaz.', done: 'Soyad siyahıdadır.' },
      },
    },
  };
}

/** By unit (SCREEN_OVERRIDES adds them to the unit's list). */
export const askModeScreens: Record<number, Record<string, ScreenOverride>> = {
  1: { d3_c10: askName() },
};
/** HELD — not in SCREEN_OVERRIDES, the learner keeps the old card (owner, 19 Dec 2026: no surname for Nora yet; with no
 *  natural review in the existing cast the task stays on the old screen). Kept only as the S2.qeyd rule's test case in
 *  check-screens; S2.qeyd waits for another pilot or the owner's decision. */
export const s2QeydHeld: Record<string, ScreenOverride> = { u2d4_c12: askSpell() };
