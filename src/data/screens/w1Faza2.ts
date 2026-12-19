// V2 W1 “Yaz” — Faza 2 modes (FAZA2_ISBOLGUSU §1–§2, package D; owner approved coding 19 Dec 2026). The plan of each
// task is its row in docs/ekran-v2/BUTUN_640_TAPSIRIQ_XERITESI.csv. Every override here waits in SCREENS_WAITING until
// the owner accepts its mockup; units 2 and 3 are switched off anyway (screensPilot.ts). The lesson files stay as they
// are: src/data/screens/index.ts merges these lists into SCREEN_OVERRIDES by unit.
import { lesson1Design } from '../lesson1Design';
import type { WriteTask } from '../designLessonTypes';
import type { ScreenOverride } from './index';

function card<T>(cards: readonly unknown[], id: string): T { return cards.find(c => (c as { id: string }).id === id) as T; }
type Old<T> = T & { review: Omit<T, 'id' | 'number' | 'type'> };

// W1.ilk “İlk mesaj” (d1_c04): the chat is empty — the learner writes its first message (a greeting); the new
// acquaintance answers with emoji only (Dərs 1: no English in the reply, no sound). The old card's rule, hint and
// explanations stay; the old 👋 line goes (the learner opens the talk now, so it is no longer an answer to a wave).
// Review (CSV): the course's new group chat — the explanations say “qrup” there instead of “tanış”.
const d1c04 = card<Old<WriteTask>>(lesson1Design.cards, 'd1_c04');
const groupVariants: WriteTask['variants'] = [
  { match: { goal: 'farewell' }, short: 'Bu ifadə sağollaşmaq üçündür. Burada salam vermək lazımdır.', explain: {
    answers: 'Hello! / Hi!', reason: 'Yazdığın söz sağollaşmadır, sən isə qrupda söhbətə yeni başlayırsan.',
    rule: 'Söhbəti salamla başlat.', example: '“Hello!” ilə salamlaş.' } },
  { match: { other: true }, short: 'Burada qrupa ingiliscə salam yazmaq lazımdır.', explain: {
    answers: 'Hello! / Hi!', reason: 'Yazdığın söz salam deyil.',
    rule: 'İlk mesaj qrupa salam verməlidir.', example: '“Hello!” ilə salamlaş.' } },
];
const firstMessage: ScreenOverride = {
  type: 'write', screen: 'W1.ilk', title: d1c04.title, why: d1c04.why, hint: d1c04.hint, placeholder: d1c04.placeholder, rule: d1c04.rule,
  prompt: 'Yeni tanışının nömrəsini aldın.\nİlk mesajı sən yaz: salam ver.',
  chat: { partner: 'Yeni tanış', from: 'other', voice: 'strangerF', lines: [], reply: '😊 👋' },
  variants: d1c04.variants,
  review: {
    screen: 'W1.ilk', title: d1c04.review.title, why: d1c04.why, hint: d1c04.review.hint, placeholder: d1c04.review.placeholder, rule: d1c04.review.rule,
    prompt: 'Kursun yeni qrup çatına qoşuldun.\nİlk mesajı sən yaz: salam ver.',
    chat: { partner: 'Kursun qrupu', from: 'other', lines: [], reply: '👋 😊' },
    variants: groupVariants,
  },
};

/** The Faza 2 W1 overrides per unit (merged into SCREEN_OVERRIDES by src/data/screens/index.ts). */
export const W1_FAZA2: Record<number, Record<string, ScreenOverride>> = {
  1: {
    d1_c04: firstMessage,
  },
};
