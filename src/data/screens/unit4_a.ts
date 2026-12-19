// Faza 6 (owner, 19 Dec 2026: start Bölmə 4 with the material that already exists): Bölmə 4's chat tasks on the approved
// W1 modes. Every id here waits in SCREENS_WAITING (unit 4 is switched off anyway); src/data/screens/index.ts merges this
// list into SCREEN_OVERRIDES[4]. The lesson files stay as they are.
// K1 (owner, 19 Dec 2026): a same-type W1.cavab override keeps the old card's content word for word (check-screens
// SAME_CONTENT); only the chat is new. Cast (AGENTS 26): Tessa ({F}, from Bölmə 4), İlora, Lamir with their portraits.
// Owner (19 Dec 2026): the woman with glasses and Nora get no facts of their own (family, age, job, country) — a line that
// tells a family fact comes from an unnamed, faceless episodic role (from 'other', strangerF voice, no face): the course
// mate (“Kurs yoldaşı”: a brother, a sister, a daughter) or the new course mate (“Yeni yoldaş”: a sister, no brother, a
// son) — two labels, so no line contradicts another of the same role. No picture is needed and every heard or shown
// English line is a recording the app already has in that speaker's voice (AGENTS 22) — no new audio, no new image.
import { ex, other } from '../unit1/build';
import { unit4Lessons } from '../unit4';
import { unit4Pools } from '../unit4/pools';
import { AGE_MISTAKES, said } from '../unit2/shared';
import type { ChoiceTask, TwoTask, Variant, WriteTask } from '../designLessonTypes';
import type { ScreenOverride } from './index';

type Old<T> = T & { review: Omit<T, 'id' | 'number' | 'type'> };
function card<T>(id: string): Old<T> {
  const c = [...unit4Lessons.flatMap(l => l.cards), ...Object.values(unit4Pools).flat()].find(x => 'id' in x && x.id === id);
  if (!c) throw new Error(`unit4_a: no old card ${id}`);
  return c as unknown as Old<T>;
}
type Chat = NonNullable<WriteTask['chat']>;

/** W1.cavab over an old write card: everything is the old card's, word for word; only the chat is new. */
function writeSame(id: string, chat: Chat, reviewChat: Chat): ScreenOverride {
  const { id: _i, number: _n, hintAssists: _h, review, ...rest } = card<WriteTask>(id);
  return { ...rest, screen: 'W1.cavab', chat, review: { ...review, screen: 'W1.cavab', chat: reviewChat } };
}

const COURSE = { partner: 'Kurs yoldaşı', from: 'other', voice: 'strangerF' } as const;
const NEWMATE = { partner: 'Yeni yoldaş', from: 'other', voice: 'strangerF' } as const;
const say = (text: string) => ({ from: 'other' as const, voice: 'strangerF' as const, text });
const tessa = (text: string, reply: string): Chat => ({ partner: '{F}', from: 'F', lines: [{ from: 'F', text }], reply });

// ── W1.cavab, the old content word for word ──
const sameCavab: Record<string, ScreenOverride> = {
  // Lesson 4: Tessa looks at the learner's photo (the old card has a text chat, no voice message — so W1.cavab, not
  // the CSV's W1.sesli); the review: the old grandmother photo, Tessa again with another question.
  u4d4_c13: writeSame('u4d4_c13', tessa("Who's he?", '😊'), tessa("Who's she?", '😊')),
  // Lesson 5: Tessa tells about her brother (canon: Elvin) and asks back; the review: the course mate, her daughter.
  u4d5_c16: writeSame('u4d5_c16', tessa('I have a brother. And you?', '😊'),
    { ...COURSE, lines: [say('Hi! I have a daughter. And you?')], reply: '👍' }),
  // Lesson 5: the course mate (a brother and a sister); the review: the new course mate (a sister, no brother) — two
  // roles, so the two lines never contradict one person.
  u4d5_c13: writeSame('u4d5_c13', { ...COURSE, lines: [say('I have a brother and a sister. And you?')], reply: '😊' },
    { ...NEWMATE, lines: [say("Hi! I don't have a brother, but I have a sister. And you?")], reply: '👍' }),
  // Lesson 6: Tessa asks about the sister in the learner's family photo; the review: the course mate about the brother.
  u4d6_c13: writeSame('u4d6_c13', tessa("Who's she? How old is she?", '😊'),
    { ...COURSE, lines: [say("Who's he? How old is he?")], reply: '👍' }),
  // Lesson 8: after the video call Tessa asks in the call's chat; the review: Tessa again, another question.
  u4d8_c09: writeSame('u4d8_c09', tessa('Do you have a son?', '😊'), tessa('Do you have a daughter?', '👍')),
};

// ── New content (NEW_CONTENT in check-screens) ──

// W1.forma u4d6_c12: the old guest list (FormSheet) on the W1 screen, as the u2d5_c05 pilot; fields, rules and
// explanations are the old card's. An age with “have” / “years” is the typical slip (the AGE_MISTAKES patterns, literal
// / missing), explained for the person the age belongs to — never with the learner's own “I'm” sentence.
const ageSlipsOf = (p: 'He' | 'She', age: string, field?: string): Variant[] => {
  const a = `${p}'s ${age}.`, f = field ? { field } : {};
  return [
    { ...f, match: AGE_MISTAKES[0].match, kind: 'literal', short: `Yaş “var” ilə yox, ${p}’s ilə deyilir.`,
      explain: ex(a, `“Onun yaşı var” sözbəsöz tərcümə olunmur — ingiliscə yaşı ${p}’s + yaş ilə deyirik.`, `${a} — düzdür; “yaşı var” kimi tərcümə — olmur.`, `How old is ${p.toLowerCase()}? — ${a}`) },
    { ...f, match: AGE_MISTAKES[1].match, kind: 'missing', short: 'Yaşı demək kifayətdir.',
      explain: ex(a, 'Ya yalnız yaşı de, ya da “years old” birlikdə.', `${a} — düzdür; ${p}'s ${age} years. — olmur.`, `${p}'s ${age} years old.`) },
  ];
};
const c612 = card<TwoTask>('u4d6_c12');
// Main: Tessa's parents' ages are canon (mother 50, father 55) — given in the task, never invented; the review keeps
// “uydura bilərsən” (the learner's own grandparents).
const NUM = (w: string, d: string) => String.raw`^(?:(?:he|she)(?:'?s|\s+is)\s+)?(?:${w}|${d})(?:\s+years\s+old)?\s*[.!]?$`;
const tessaParents = c612.fields.map(f => f.id === 'u4d6_c12a'
  ? { ...f, rule: { ...f.rule, answers: ['50'], pattern: NUM('fifty', '50') } }
  : { ...f, rule: { ...f.rule, answers: ['55'], pattern: NUM('fifty[- ]five', '55') } });
const guestList: ScreenOverride = {
  type: 'two', screen: 'W1.forma', title: c612.title, why: c612.why, hint: c612.hint, form: c612.form, fields: tessaParents,
  prompt: '{F:gen} anası əlli, atası əlli beş yaşındadır.\nAd günü qonaqlarının siyahısına onların yaşını yaz.',
  variants: [...ageSlipsOf('She', 'fifty', 'u4d6_c12a'), ...ageSlipsOf('He', 'fifty-five', 'u4d6_c12b'), ...c612.variants],
  review: {
    screen: 'W1.forma', title: c612.review.title, why: c612.review.why, hint: c612.review.hint, form: c612.review.form, fields: c612.review.fields,
    prompt: c612.review.prompt, variants: [...ageSlipsOf('She', 'sixty', 'u4d6_c12a'), ...ageSlipsOf('He', 'sixty-five', 'u4d6_c12b'), ...c612.review.variants],
  },
};

// W1.iki u4d5_c12: the old two-message thread with Lamir (his own recording of the line); the review with the new course
// mate (the old review's “Yeni yoldaş”). The
// fields, rules and explanations are the old card's; the question written before the fact is the order mistake.
const c512 = card<TwoTask>('u4d5_c12');
const ASK_HAVE = String.raw`^(?:(?:hi|and)\s*[,!.]?\s*)?do\s+you\s+have\b`;
const askFirst = (field: string, answers: string): Variant[] => {
  const e = ex(answers, 'Əvvəl öz ailəndən yazırsan, sonra onun ailəsini soruşursan: birinci mesaj sənin cavabındır.', 'Birinci: I have a sister. İkinci: Do you have a son?', answers);
  return [
    { match: { swapped: true }, kind: 'order', short: 'Əvvəl öz ailəndən yaz, sonra soruş.', explain: e },
    { field, match: { pattern: ASK_HAVE }, kind: 'order', short: 'Əvvəl öz ailəndən yaz, sonra soruş.', explain: e },
  ];
};
const familyThread: ScreenOverride = {
  type: 'two', screen: 'W1.iki', title: c512.title, why: c512.why, hint: c512.hint, fields: c512.fields,
  prompt: '{B} çatda ailəsindən yazdı.\nİki mesaj yaz:\n1. Bacın var, yoxsa yox (uydura bilərsən).\n2. Soruş: oğlu varmı?',
  thread: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'I have a brother and a sister.' }], pills: c512.thread!.pills, replies: c512.thread!.replies },
  variants: [...askFirst('u4d5_c12a', "I have a sister. → Do you have a son?"), ...c512.variants],
  review: {
    screen: 'W1.iki', title: c512.review.title, why: c512.review.why, hint: c512.review.hint, fields: c512.review.fields,
    prompt: 'Yeni yoldaş çatda ailəsindən yazdı.\nİki mesaj yaz:\n1. Qardaşın var, yoxsa yox (uydura bilərsən).\n2. Soruş: qızı varmı?',
    thread: { partner: 'Yeni yoldaş', from: 'other', voice: 'strangerF', lines: [say('I have a son.')], pills: c512.review.thread!.pills, replies: c512.review.thread!.replies },
    variants: [...askFirst('u4d5_c12a', "I have a brother. → Do you have a daughter?"), ...c512.review.variants],
  },
};

// ── Pool cards (POOL_VE_REVIEW_XERITESI.csv, unit 4): the old choice becomes writing; its wrong options are now its
// mistakes, with kinds (the old option's own line and explanation). NEW_CONTENT. ──
type Opt = { option: string; pattern: string; kind: NonNullable<Variant['kind']> };
const fromOptions = (vs: ChoiceTask['variants'], opts: Opt[]): Variant[] => opts.map(({ option, pattern, kind }) => {
  const v = vs.find(x => 'option' in x.match && x.match.option === option)!;
  return { match: { pattern }, kind, short: v.short, explain: v.explain };
});
const END = String.raw`[\s.!]*`;
const APOS = `['’]`;

// W1.cavab b4_d4_p1 (“Cavab ver”): the learner's photo with their mother is on their page; Tessa asks (her recording).
// “Yes, she is.”, “Yes, she's my mother.” and “Yes, this is my mother.” are natural answers too (a bare “Yes, it's.” stays
// the apostrophe mistake). Review: İlora and the photo with the father.
const p41 = card<ChoiceTask>('b4_d4_p1');
const yesItIs = (he: 'he' | 'she', who: string) => said(
  String.raw`^yes\s*,?\s*(?:(?:it|${he})\s+is${END}(?:(?:${he}${APOS}?s|${he}\s+is|this\s+is)\s+my\s+${who}${END})?|(?:it|${he}|this)(?:${APOS}s|\s+is)\s+my\s+${who}${END})$`,
  'Yes, it is.', `Yes, it is. ${he === 'he' ? 'He' : 'She'}'s my ${who}.`, `Yes, ${he}'s my ${who}.`, `Yes, this is my ${who}.`);
const onlyYes = (who: string, line: string): Variant => ({ match: { words: ['yes', 'yeah'] }, kind: 'missing', short: 'Tam qısa cavab ver: Yes, it is.',
  explain: ex('Yes, it is.', 'Təkcə “yes” azdır. Qısa cavab tam olur: Yes, it is.', `${line} — Yes, it is.`, `Yes, it is. ${who}`) });
const notNo = (line: string): Variant => ({ match: { pattern: String.raw`^no\b` }, kind: 'situation', short: 'Şəkildəki həqiqətən odur — “bəli” de.',
  explain: ex('Yes, it is.', 'Şəkildəki adam doğrudan da sənin ailəndəndir, ona görə “xeyr” demirsən.', `${line} — Yes, it is.`, 'Yes, it is.') });
const p41Slips = (vs: ChoiceTask['variants']) => fromOptions(vs, [
  { option: 'Yes, I am.', pattern: String.raw`^yes\s*,?\s*i(?:${APOS}?m|\s+am)\b`, kind: 'pronoun' },
  { option: "Yes, it's.", pattern: String.raw`^yes\s*,?\s*it${APOS}s${END}$`, kind: 'apostrophe' }]);
const photoCheck: ScreenOverride = {
  type: 'write', screen: 'W1.cavab', title: 'Cavab yaz', why: p41.why, hint: 'Düşün: sual şəkildəki adam haqqındadır, sənin haqqında yox.', placeholder: 'Cavabını yaz',
  prompt: 'Səhifənə ananla şəklini qoydun. {F} ona baxıb yazdı.\nŞəkildəki həqiqətən anandır. Ona cavab yaz.',
  chat: tessa('Is this your mother?', '😊'), rule: yesItIs('she', 'mother'),
  variants: [onlyYes("She's my mother.", 'Is this your mother?'), ...p41Slips(p41.variants), notNo('Is this your mother?'),
    other('Qısa cavab ver: bəli, odur.', ex('Yes, it is.', 'Is this your mother? sualına Yes, it is. deyə cavab verirsən.', 'Is this your mother? — Yes, it is.', "Yes, it is. She's my mother."))],
  review: {
    screen: 'W1.cavab', title: 'Cavab yaz', why: p41.review.why, hint: 'Düşün: sual şəkildəki adam haqqındadır, sənin haqqında yox.', placeholder: 'Cavabını yaz',
    prompt: 'Səhifənə atanla şəklini qoydun. {G} ona baxıb yazdı.\nŞəkildəki həqiqətən atandır. Ona cavab yaz.',
    chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Is this your father?' }], reply: '👍' }, rule: yesItIs('he', 'father'),
    variants: [onlyYes("He's my father.", 'Is this your father?'), ...p41Slips(p41.review.variants), notNo('Is this your father?'),
      other('Qısa cavab ver: bəli, odur.', ex('Yes, it is.', 'Is this your father? sualına Yes, it is. deyə cavab verirsən.', 'Is this your father? — Yes, it is.', "Yes, it is. He's my father."))],
  },
};

// W1.ilk b4_d4_p3 (“Nə soruşursan?”): Tessa put her family photos on her page; in one there is a woman the learner does
// not know. The learner opens the chat; Tessa answers in her own recording. Review: Lamir, a man — his brother (his recording).
const p43 = card<ChoiceTask>('b4_d4_p3');
const whoRule = (p: 'he' | 'she') => said(String.raw`^(?:(?:hi|hello)\s*[,!.]?\s*)?who(?:${APOS}?s|\s+is)\s+(?:${p}|this)\s*[?!.]*$`,
  `Who's ${p}?`, `Hi! Who's ${p}?`);
const askWho: ScreenOverride = {
  type: 'write', screen: 'W1.ilk', title: 'İlk mesaj', why: p43.why, hint: p43.hint, placeholder: 'Mesajını yaz',
  prompt: '{F} öz səhifəsində ailə şəkillərini paylaşıb. Bir şəkildə tanımadığın qadın var.\nİlk mesajı sən yaz: onun kim olduğunu soruş.',
  chat: { partner: '{F}', from: 'F', lines: [], reply: "She's my mother." }, rule: whoRule('she'),
  variants: [...fromOptions(p43.variants, [
    { option: "Who's he?", pattern: String.raw`\bwho(?:${APOS}?s|\s+is)\s+he\b`, kind: 'pronoun' },
    { option: "Where's she from?", pattern: String.raw`\bwhere\b`, kind: 'meaning' }]),
  other('Qadının kim olduğunu soruş.', ex("Who's she?", 'Qadının kim olduğunu Who’s she? ilə soruşursan.', 'Who’s he? — o kimdir (kişi); Who’s she? — o kimdir (qadın).', "Hi! Who's she?"))],
  review: {
    screen: 'W1.ilk', title: 'İlk mesaj', why: p43.review.why, hint: p43.review.hint, placeholder: 'Mesajını yaz',
    prompt: '{B} öz səhifəsində ailə şəkillərini paylaşıb. Bir şəkildə tanımadığın kişi var.\nİlk mesajı sən yaz: onun kim olduğunu soruş.',
    chat: { partner: '{B}', from: 'B', lines: [], reply: 'This is my brother.' }, rule: whoRule('he'),
    variants: [...fromOptions(p43.review.variants, [
      { option: "Who's she?", pattern: String.raw`\bwho(?:${APOS}?s|\s+is)\s+she\b`, kind: 'pronoun' },
      { option: 'Is this your mother?', pattern: String.raw`\bmother\b`, kind: 'meaning' }]),
    other('Kişinin kim olduğunu soruş.', ex("Who's he?", 'Kişinin kim olduğunu Who’s he? ilə soruşursan.', 'Who’s he? — o kimdir (kişi); Who’s she? — o kimdir (qadın).', "Hi! Who's he?"))],
  },
};

// W1.cavab b4_d5_p2 (“Ailəni say”): Tessa writes about her son (canon: Leo, her recording); the learner tells their own
// family from the facts in the task text: one person they have, one they do not. Review: Lamir (his recording).
const p52 = card<ChoiceTask>('b4_d5_p2');
const HAVE = String.raw`i\s+have\s+a`, NOT = String.raw`i\s+(?:don${APOS}?t|do\s+not)\s+have\s+a`, JOIN = String.raw`\s*(?:[,.]?\s*(?:but|and)\s+|[,.]\s*)`;
const haveNot = (yes: string, no: string) => said(
  String.raw`^(?:(?:hi|oh,?\s*nice)\s*[,!.]?\s*)?(?:${HAVE}\s+${yes}${JOIN}${NOT}\s+${no}|${NOT}\s+${no}${JOIN}${HAVE}\s+${yes})${END}$`,
  `I have a ${yes}, but I don't have a ${no}.`, `I don't have a ${no}, but I have a ${yes}.`);
const halfOnly = (yes: string, no: string): Variant => ({ match: { pattern: String.raw`^(?:${HAVE}\s+${yes}|${NOT}\s+${no})${END}$` }, kind: 'missing',
  short: 'İkisini də yaz: kimin var, kimin yoxdur.', explain: ex(`I have a ${yes}, but I don't have a ${no}.`, 'Tapşırıqda iki fakt var — ikisini də bir mesajda de.', 'Var — I have; yoxdur — I don’t have; ikisini but birləşdirir.', `I have a ${yes}, but I don't have a ${no}.`) });
const p52Slips = (vs: ChoiceTask['variants'], yes: string, no: string, both: string, none: string) => fromOptions(vs, [
  { option: both, pattern: String.raw`^(?!.*\b(?:don${APOS}?t|not)\b).*\bhave\s+a\s+${no}\b`, kind: 'situation' },
  { option: none, pattern: String.raw`\b(?:don${APOS}?t|do\s+not)\s+have\s+a\s+${yes}\b`, kind: 'situation' }]);
const familyFacts: ScreenOverride = {
  type: 'write', screen: 'W1.cavab', title: 'Cavab yaz', why: p52.why, hint: 'Kimin var, kimin yoxdur? İkisini də bir mesajda yaz.', placeholder: 'Mesajını yaz',
  prompt: '{F} çatda ailəsindən yazdı. Sən də öz ailəndən yaz.\nTutaq ki, bacın var, qardaşın yoxdur.',
  chat: tessa('I have a son. His name is Leo.', '😊'), rule: haveNot('sister', 'brother'),
  variants: [halfOnly('sister', 'brother'), ...p52Slips(p52.variants, 'sister', 'brother', 'I have a sister, but I have a brother.', "I don't have a sister, but I don't have a brother."),
    other('Bacın var, qardaşın yoxdur — ikisini də de.', ex("I have a sister, but I don't have a brother.", 'Var — I have; yoxdur — I don’t have.', 'I have — məndə var; I don’t have — məndə yoxdur.', "I have a sister, but I don't have a brother."))],
  review: {
    screen: 'W1.cavab', title: 'Cavab yaz', why: p52.review.why, hint: 'Kimin var, kimin yoxdur? İkisini də bir mesajda yaz.', placeholder: 'Mesajını yaz',
    prompt: '{B} çatda ailəsindən yazdı. Sən də öz ailəndən yaz.\nTutaq ki, oğlun var, qızın yoxdur.',
    chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'I have a brother and a sister.' }], reply: '👍' }, rule: haveNot('son', 'daughter'),
    variants: [halfOnly('son', 'daughter'), ...p52Slips(p52.review.variants, 'son', 'daughter', 'I have a son, but I have a daughter.', "I don't have a son, but I don't have a daughter."),
      other('Oğlun var, qızın yoxdur — ikisini də de.', ex("I have a son, but I don't have a daughter.", 'Var — I have; yoxdur — I don’t have.', 'I have — məndə var; I don’t have — məndə yoxdur.', "I have a son, but I don't have a daughter."))],
  },
};

// W1.sesli b4_d6_p2 (“Yaşı de”): the learner sent a photo of their sister to the course mate; she asks in a voice message
// (her recording); the age is a fact in the task text. Review: Lamir asks about the brother (his recording).
const p62 = card<ChoiceTask>('b4_d6_p2');
const ageRule = (p: 'he' | 'she', word: string, digits: string) => said(
  String.raw`^(?:${p}${APOS}?s|${p}\s+is|my\s+(?:sister|brother)\s+is)\s+(?:${word}|${digits})(?:\s+years\s+old)?${END}$`,
  `${p === 'he' ? 'He' : 'She'}'s ${word}.`);
const p62Slips = (vs: ChoiceTask['variants'], wrongP: string, wrongPattern: string, age: string) => fromOptions(vs, [
  { option: `${wrongP} ${age}.`, pattern: wrongPattern, kind: 'pronoun' },
  { option: `I'm ${age}.`, pattern: String.raw`^i(?:${APOS}?m|\s+am)\b`, kind: 'pronoun' }]);
const ageBack: ScreenOverride = {
  type: 'write', screen: 'W1.sesli', title: 'Səsli mesaja yaz', why: p62.why, hint: 'Düşün: bacın haqqında yazırsan, özün haqqında yox.', placeholder: 'Cavabını yaz',
  prompt: 'Bacının şəklini kurs yoldaşına göndərdin. O, səsli mesaj göndərdi.\nBacın otuz yaşındadır. Ona cavab yaz.', audio: 'How old is she?',
  chat: { ...COURSE, lines: [], reply: '👍' }, rule: ageRule('she', 'thirty', '30'),
  variants: [...ageSlipsOf('She', 'thirty'),
    ...p62Slips(p62.variants, "He's", String.raw`^he(?:${APOS}?s|\s+is)\b`, 'thirty'),
    other('Bacının yaşını de.', ex("She's thirty.", 'Qadının yaşını She’s + yaş ilə deyirsən.', 'He’s [yaş] — kişi; She’s [yaş] — qadın.', "She's thirty."))],
  review: {
    screen: 'W1.sesli', title: 'Səsli mesaja yaz', why: p62.review.why, hint: 'Düşün: qardaşın haqqında yazırsan, özün haqqında yox.', placeholder: 'Cavabını yaz',
    prompt: 'Qardaşının şəklini {B:dat} göndərdin. O, səsli mesaj göndərdi.\nQardaşın iyirmi yaşındadır. Ona cavab yaz.', audio: 'How old is he?', heard: { who: 'B' },
    chat: { partner: '{B}', from: 'B', lines: [], reply: '👍' }, rule: ageRule('he', 'twenty', '20'),
    variants: [...ageSlipsOf('He', 'twenty'),
      ...p62Slips(p62.review.variants, "She's", String.raw`^she(?:${APOS}?s|\s+is)\b`, 'twenty'),
      other('Qardaşının yaşını de.', ex("He's twenty.", 'Kişinin yaşını He’s + yaş ilə deyirsən.', 'He’s [yaş] — kişi; She’s [yaş] — qadın.', "He's twenty."))],
  },
};

/** Faza 6 (existing material): Bölmə 4's W1 overrides (merged into SCREEN_OVERRIDES[4] by src/data/screens/index.ts). */
export const unit4AScreens: Record<string, ScreenOverride> = {
  ...sameCavab,
  u4d6_c12: guestList,
  u4d5_c12: familyThread,
  b4_d4_p1: photoCheck,
  b4_d4_p3: askWho,
  b4_d5_p2: familyFacts,
  b4_d6_p2: ageBack,
};
