// V2 W1 “Yaz” — Faza 2 modes (FAZA2_ISBOLGUSU §1–§2, package D; owner approved coding 19 Dec 2026). The plan of each
// task is its row in docs/ekran-v2/BUTUN_640_TAPSIRIQ_XERITESI.csv. Every override here waits in SCREENS_WAITING until
// the owner accepts its mockup; units 2 and 3 are switched off anyway (screensPilot.ts). The lesson files stay as they
// are: src/data/screens/index.ts merges these lists into SCREEN_OVERRIDES by unit.
import { lesson1Design } from '../lesson1Design';
import { ex, goal, other } from '../unit1/build';
import { lesson2 } from '../unit1/lesson2';
import { lesson5 as u2lesson5 } from '../unit2/lesson5';
import { lesson5a as u3lesson5a } from '../unit3/lesson5a';
import { said } from '../unit3/shared';
import type { ChoiceTask, TwoTask, Variant, WriteTask } from '../designLessonTypes';
import type { ScreenOverride } from './index';

function card<T>(cards: readonly unknown[], id: string): T { return cards.find(c => (c as { id: string }).id === id) as T; }
type Old<T> = T & { review: Omit<T, 'id' | 'number' | 'type'> };

// W1.ilk “İlk mesaj” (d1_c04): the chat is empty — the learner writes its first message (a greeting); the new
// acquaintance answers with emoji only (Dərs 1: no English in the reply, no sound). The old card's rule, hint and
// explanations stay; the old 👋 line goes (the learner opens the talk now, so it is no longer an answer to a wave).
// Review (CSV): the course's new group chat — the explanations say “qrup” there instead of “tanış”.
// Faces (owner via Codex, 19 Dec 2026: no grey silhouettes; existing cast only, AGENTS 26): the course group is drawn as the
// approved R1 group chat (“Kurs · 3 nəfər”, no group picture); its 👋 comes from İlora, the learner's course friend from
// Bölmə 1 (BIRTALK §2 item 15). The new acquaintance (owner, 19 Dec 2026) is the unnamed woman with glasses (strangerF) —
// the same person as R1's guest with the empty name card (d4_c02, d5_c06, d6_c06, d8_c06), one label “Yeni tanış”
// everywhere in Bölmə 1 (check-screens: one face, one label).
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
  chat: { partner: 'Yeni tanış', from: 'other', voice: 'strangerF', lines: [], reply: '😊 👋', face: 'glasses' },
  variants: d1c04.variants,
  review: {
    screen: 'W1.ilk', title: d1c04.review.title, why: d1c04.why, hint: d1c04.review.hint, placeholder: d1c04.review.placeholder, rule: d1c04.review.rule,
    prompt: 'Kursun yeni qrup çatına qoşuldun.\nİlk mesajı sən yaz: salam ver.',
    chat: { partner: 'Kursun qrupu', from: 'other', lines: [], reply: '👋 😊', group: { members: 3, replyBy: { from: 'G', name: '{G}' } } },
    variants: groupVariants,
  },
};

// W1.iki “İki mesaj” (d1_c10): the old two-message timeline (ChatTimeline) on the W1 screen — a greeting before the
// meeting, a farewell after it, each sent at its own time pill. Fields, rules and explanations are the old card's; the
// order mistake (a farewell first, a greeting last) now carries its kind (order). The unnamed acquaintance is no longer
// drawn with Lamir's portrait (one face, one person — owner, 18 Dec 2026): the neutral contact picture. Review (CSV):
// a video call with Lamir — his name may be written with the greeting (“Hi, Lamir!”).
// The acquaintance is the woman with glasses (owner, 19 Dec 2026; see W1.ilk), under the same label “Yeni tanış”.
const d1c10 = card<Old<TwoTask>>(lesson1Design.cards, 'd1_c10');
const withOrderKind = (vs: TwoTask['variants']): TwoTask['variants'] => vs.map(v => ('swapped' in v.match ? { ...v, kind: 'order' as const } : v));
const twoMessages: ScreenOverride = {
  type: 'two', screen: 'W1.iki', title: d1c10.title, why: d1c10.why, hint: d1c10.hint, fields: d1c10.fields,
  prompt: 'Bu gün tanışınla görüşəcəksən.\nGörüşdən əvvəl və sonra ona bir mesaj yaz.',
  thread: { partner: 'Yeni tanış', from: 'other', face: 'glasses', lines: [{ from: 'other', text: '👋' }], pills: ['14:00 · Görüşdən əvvəl', '☕ Görüş bitdi · 16:30'], replies: ['😊', '👋'] },
  variants: withOrderKind(d1c10.variants),
  review: {
    screen: 'W1.iki', title: d1c10.review.title, why: d1c10.why, hint: d1c10.review.hint, fields: d1c10.review.fields,
    prompt: 'Axşam {B} ilə video zəngin var.\nZəngdən əvvəl və sonra ona bir mesaj yaz.',
    thread: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: '👋' }], pills: ['19:00 · Zəngdən əvvəl', '📹 Zəng bitdi · 19:20'], replies: ['😊', '👋'] },
    variants: withOrderKind(d1c10.review.variants),
  },
};

// W1.sekil “Şəkil altı” (d2_c03): the learner sends a picture to a group chat and writes the caption that introduces
// them — the old choice “Düzgün cümləni seç” becomes writing (CSV, catalogue §4). The old card's two wrong options
// stay as its mistakes, now with their kinds: “My name [ad]” (is left out — be), “I name is [ad]” (I for My —
// possessive); their shorts and explanations are the old card's. I'm [ad] is right too (taught in Dərs 2). The picture
// is existing HD art (photoArt.ts): the course lounge; review — the party room, sent to new friends (no person in
// either: the learner has no face of their own).
// Both chats are groups, drawn as the approved R1 group chat (name + “3 nəfər”, no group picture); the 👋 comes from one member
// with their own portrait: Lamir in the course group, İlora among the new friends from the party (both at the party in R1's
// “Ziyafət” chat, d4_c07 review).
const d2c03 = card<Old<ChoiceTask>>(lesson2.cards, 'd2_c03');
const optionVariant = (vs: ChoiceTask['variants'], option: string, kind: NonNullable<Variant['kind']>, pattern: string): Variant => {
  const v = vs.find(x => 'option' in x.match && x.match.option === option)!;
  return { match: { pattern }, kind, short: v.short, explain: v.explain };
};
const NO_IS = String.raw`\bmy\s+name\s+(?!is\b|'s\b|’s\b)`, I_NAME = String.raw`\bi\s+name\b`;
const captionVariants = (vs: ChoiceTask['variants'], example: string): Variant[] => [
  optionVariant(vs, 'My name [ad]', 'be', NO_IS),
  optionVariant(vs, 'I name is [ad]', 'possessive', I_NAME),
  other('Özünü bir cümlə ilə təqdim et.', ex("My name is [ad] / I'm [ad]", 'Hamı səni tanısın deyə adını cümlə ilə yazırsan.', 'My name is + adın.', example)),
];
const caption = goal(['introduce'], ['My name is [ad]', 'Hi! My name is [ad]', "I'm [ad]", "Hello! I'm [ad]"]);
const photoCaption: ScreenOverride = {
  type: 'write', screen: 'W1.sekil', title: 'Şəklin altına yaz', why: d2c03.why, hint: d2c03.hint, placeholder: 'Şəklin altına yaz', rule: caption,
  prompt: 'Kursun qrup çatına kursdan bir şəkil göndərirsən.\nŞəklin altına yaz ki, hamı səni tanısın.',
  chat: { partner: 'Kursun qrupu', from: 'other', lines: [], reply: '👋 😊', group: { members: 3, replyBy: { from: 'B', name: '{B}' } } },
  photo: { from: 'Sən', shows: 'Kursun foyesi: kitab rəfi, divan, piştaxta', art: 'course_lounge' },
  variants: captionVariants(d2c03.variants, 'Hi! My name is [ad]'),
  review: {
    screen: 'W1.sekil', title: 'Şəklin altına yaz', why: d2c03.why, hint: d2c03.review.hint, placeholder: 'Şəklin altına yaz', rule: caption,
    prompt: 'Ziyafətdən bir şəkli yeni dostlarının çatına göndərirsən.\nŞəklin altına yaz ki, hamı səni tanısın.',
    chat: { partner: 'Yeni dostlar', from: 'other', lines: [], reply: '😊 👋', group: { members: 3, replyBy: { from: 'G', name: '{G}' } } },
    photo: { from: 'Sən', shows: 'Ziyafət otağı: şarlar, divan, işıqlar', art: 'party_room' },
    variants: captionVariants(d2c03.review.variants, 'Hello! My name is [ad]'),
  },
};

// W1.forma “Forma” (u2d5_c05): the old registration form (FormSheet — a UI form: header, labelled fields; never a drawn
// sheet of paper) on the W1 screen; after a right check it is stamped “Qəbul olundu”. Fields, rules and explanations
// are the old card's. Own data takes any name, so a swap is caught only in the review, where the passport gives
// “ALIYEV KAMRAN” (surname first) and the form asks Last name first: the name in the other's line is a meaning mistake.
const u2d5c05 = card<Old<TwoTask>>(u2lesson5.cards, 'u2d5_c05');
const swapNote = (field: string, wrote: string, answers: string, reason: string, rule: string): Variant =>
  ({ field, match: { words: [wrote.toLowerCase()] }, kind: 'meaning', short: reason, explain: ex(answers, reason, rule, 'First name — ad; Last name — soyad.') });
const formFill: ScreenOverride = {
  type: 'two', screen: 'W1.forma', title: u2d5c05.title, why: u2d5c05.why, hint: u2d5c05.hint, form: u2d5c05.form, fields: u2d5c05.fields,
  prompt: 'Kursa yazılırsan.\nQeydiyyat formasını doldur.',
  variants: u2d5c05.variants,
  review: {
    screen: 'W1.forma', title: u2d5c05.review.title, why: u2d5c05.review.why, hint: u2d5c05.review.hint, form: u2d5c05.review.form, fields: u2d5c05.review.fields,
    prompt: u2d5c05.review.prompt,
    variants: [
      swapNote('u2d5_c05b', 'Kamran', 'Aliyev', 'Kamran addır. Last name sətrinə soyad yazılır.', 'Last name — Aliyev; First name — Kamran.'),
      swapNote('u2d5_c05a', 'Aliyev', 'Kamran', 'Aliyev soyaddır. First name sətrinə ad yazılır.', 'First name — Kamran; Last name — Aliyev.'),
      ...u2d5c05.review.variants,
    ],
  },
};

// W1.xeber “Xəbər çatdır” (u3d5a_c10): a woman wrote “I'm from …” in the language club's group chat; the friend who is
// not in that group gets the news from the learner: I'm → She's (the old tiles become writing — CSV). Her message stays
// on screen above the friend's chat (text, never sounded); copying it (“I'm from Germany.”) or he for she is a pronoun
// mistake, a missing is a be mistake. The friend's name may be written with the message (gradeText's address rule).
// Review (CSV): the hostel chat, a man from Iran, told to İlora.
const u3c10 = card<Old<WriteTask>>(u3lesson5a.cards, 'u3d5a_c10');
const GREET = String.raw`^(?:(?:hi|hello)[,!.]?\s+)?`;
const relayRule = (who: 'she' | 'he', country: string, nation?: string) => said(
  String.raw`${GREET}${who}(?:'s|’s|\s+is)\s+(?:from\s+${country.toLowerCase()}${nation ? `|${nation.toLowerCase()}` : ''})\s*[.!]?$`,
  `${who === 'she' ? 'She' : 'He'}'s from ${country}.`, `${who === 'she' ? 'She' : 'He'} is from ${country}.`, ...(nation ? [`${who === 'she' ? 'She' : 'He'}'s ${nation}.`] : []));
function relayVariants(who: 'she' | 'he', country: string, example: string): Variant[] {
  const She = who === 'she' ? 'She' : 'He', other_ = who === 'she' ? 'he' : 'she', person = who === 'she' ? 'Qadın' : 'Oğlan', personGen = who === 'she' ? 'Qadının' : 'Oğlanın', about = who === 'she' ? 'qadın' : 'oğlan';
  const model = `${She}'s from ${country}.`;
  return [
    { match: { pattern: String.raw`${GREET}i(?:'m|’m|\s+am)\b` }, kind: 'pronoun', short: `${person} özü haqqında I’m yazdı. Sən onun haqqında yazırsan — ${who}.`,
      explain: ex(model, `${personGen} sözünü başqasına çatdırırsan: I’m əvəzinə ${She.toLowerCase()}’s.`, `I'm from ${country}. — mən; ${model} — o (${about}).`, example) },
    { match: { pattern: String.raw`${GREET}${other_}\b` }, kind: 'pronoun', short: `${person} haqqında yazırsan — ${who}.`,
      explain: ex(model, `Azərbaycancada ikisi də “o”dur, ingiliscə ${about} üçün ${who} deyilir.`, `${model} — ${about}; ${other_ === 'he' ? 'He' : 'She'}'s from ${country}. — ${other_ === 'he' ? 'kişi' : 'qadın'}.`, example) },
    { match: { pattern: String.raw`\bs?he\s+from\b` }, kind: 'be', short: `${She}-dən sonra “is” lazımdır.`,
      explain: ex(model, 'Azərbaycancada “-dır” şəkilçidir, ingiliscə ayrıca söz kimi gəlir: is, qısası ’s.', `${model} — düzdür; ${She} from ${country}. — olmur.`, example) },
    other(`${person} haradandır? Onun mesajına bax.`, ex(model, `${person} haqqında ${She}’s from, sonra ölkə: ${country}.`, `${model}`, example)),
  ];
}
const relayNews: ScreenOverride = {
  type: 'write', screen: 'W1.xeber', title: 'Xəbəri çatdır', why: u3c10.why, hint: u3c10.hint, placeholder: 'Mesajını yaz',
  prompt: 'Dil klubunun qrup çatına yeni bir qadın yazdı.\n{B} bu qrupda deyil. Ona yaz: qadın haradandır?',
  relay: { place: 'Dil klubu', from: 'Yeni üzv', text: "Hi! I'm from Germany." },
  chat: { partner: '{B}', from: 'B', lines: [], reply: 'OK! 👍' },
  rule: relayRule('she', 'Germany', 'German'), variants: relayVariants('she', 'Germany', "She's from France."),
  review: {
    screen: 'W1.xeber', title: 'Xəbəri çatdır', why: u3c10.review.why, hint: u3c10.review.hint, placeholder: 'Mesajını yaz',
    prompt: 'Hostelin çatına yeni bir oğlan yazdı.\n{G} bu çatda deyil. Ona yaz: oğlan haradandır?',
    relay: { place: 'Hostel', from: 'Yeni qonaq', text: "Hi! I'm from Iran." },
    chat: { partner: '{G}', from: 'G', lines: [], reply: 'OK! 😊' },
    rule: relayRule('he', 'Iran'), variants: relayVariants('he', 'Iran', "He's from Turkey."),
  },
};

/** The Faza 2 W1 overrides per unit (merged into SCREEN_OVERRIDES by src/data/screens/index.ts). */
export const W1_FAZA2: Record<number, Record<string, ScreenOverride>> = {
  1: {
    d1_c04: firstMessage,
    d1_c10: twoMessages,
    d2_c03: photoCaption,
  },
  2: {
    u2d5_c05: formFill,
  },
  3: {
    u3d5a_c10: relayNews,
  },
};
