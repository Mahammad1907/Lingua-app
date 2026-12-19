// Faza 4 G1 (owner approved Faza 4 coding, 19 Dec 2026; plan docs/ekran-v2/faza4/HAZIRLIQ.md): Bölmə 2's W1 tasks on the
// approved W1 modes. Every id here waits in SCREENS_WAITING (unit 2 is switched off anyway). The lesson files stay as
// they are: src/data/screens/index.ts merges this list into SCREEN_OVERRIDES[2].
// K1 (owner, 19 Dec 2026): a same-type W1.cavab / W1.sesli override keeps the old card's content word for word
// (check-screens SAME_CONTENT); only the chat is new. Cast (AGENTS 26; Tessa only from Bölmə 4): İlora and Lamir with
// their portraits, Nora (bun face, strangerF), the woman with glasses (strangerF) for an unnamed woman. Every heard or
// shown English line is a recording the app already has in that speaker's voice (AGENTS 22) — no new audio, no image.
import { ex, goal, other } from '../unit1/build';
import { lesson1a } from '../unit2/lesson1a';
import { lesson1b } from '../unit2/lesson1b';
import { lesson2, lesson2Part2 } from '../unit2/lesson2';
import { lesson3a, lesson3aPart2 } from '../unit2/lesson3a';
import { lesson3c } from '../unit2/lesson3c';
import { lesson4, lesson4Part2 } from '../unit2/lesson4';
import { lesson5, lesson5Part2 } from '../unit2/lesson5';
import { lesson3b, lesson3bPart2 } from '../unit2/lesson3b';
import { lesson6, lesson6Part2 } from '../unit2/lesson6';
import { lesson7a, lesson7aPart2 } from '../unit2/lesson7a';
import { lesson7b, lesson7bPart2 } from '../unit2/lesson7b';
import { lesson8 } from '../unit2/lesson8';
import { unit2Pools } from '../unit2/pools';
import { AGE_MISTAKES, said } from '../unit2/shared';
import type { ChoiceTask, DesignLesson, TwoTask, Variant, WriteTask } from '../designLessonTypes';
import type { ScreenOverride } from './index';

type Old<T> = T & { review: Omit<T, 'id' | 'number' | 'type'> };
const LESSONS: DesignLesson[] = [lesson1a, lesson1b, lesson2, lesson2Part2, lesson3a, lesson3aPart2, lesson3b, lesson3bPart2, lesson3c, lesson4, lesson4Part2,
  lesson5, lesson5Part2, lesson6, lesson6Part2, lesson7a, lesson7aPart2, lesson7b, lesson7bPart2, lesson8];
function card<T>(id: string): Old<T> {
  const c = [...LESSONS.flatMap(l => l.cards), ...Object.values(unit2Pools).flat()].find(x => 'id' in x && x.id === id);
  if (!c) throw new Error(`unit2_w1: no old card ${id}`);
  return c as unknown as Old<T>;
}
type Chat = NonNullable<WriteTask['chat']>;

/** W1.cavab / W1.sesli over an old write card: everything is the old card's, word for word; only the chat is new. */
function writeSame(id: string, screen: 'W1.cavab' | 'W1.sesli', chat: Chat, reviewChat: Chat): ScreenOverride {
  const { id: _i, number: _n, hintAssists: _h, review, ...rest } = card<WriteTask>(id);
  return { ...rest, screen, chat, review: { ...review, screen, chat: reviewChat } };
}

// Chat partners. A stranger's line keeps the stranger's own voice; the face is named per chat (Codex W1-2). One face, one
// person in a unit (check-screens facePeople): in Bölmə 2 the woman with glasses is always “Yeni tanış” (as the owner
// named her for Bölmə 1's acquaintance, 19 Dec 2026); Nora is the bun face.
const ACQUAINTANCE = { partner: 'Yeni tanış', from: 'other', face: 'glasses', voice: 'strangerF' } as const;
const NORA = { partner: 'Nora', from: 'other', face: 'bun', voice: 'strangerF' } as const;
const say = (text: string) => ({ from: 'other' as const, voice: 'strangerF' as const, text });
/** A group chat (the approved R1 group header, no picture): the line comes from one member, the reaction from another. */
const group = (partner: string, members: number, from: 'G' | 'B' | 'other', text: string, by: 'G' | 'B', reply: string): Chat => ({
  partner, from, lines: [from === 'other' ? say(text) : { from, text }], reply, group: { members, replyBy: { from: by, name: `{${by}}` } },
});

// ── W1.cavab, the old content word for word ──
const sameCavab: Record<string, ScreenOverride> = {
  // The bus number written to a course mate: Lamir thanks (his own recording); the review: İlora.
  u2d1b_c12: writeSame('u2d1b_c12', 'W1.cavab',
    { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Seven? Thank you!' }], reply: '😊' },
    { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Eight? Thanks!' }], reply: '👍' }),
  // The new acquaintance (the woman with glasses) tells her age and asks; the review: Lamir.
  u2d7b_c16: writeSame('u2d7b_c16', 'W1.cavab',
    { ...ACQUAINTANCE, lines: [say("I'm twenty-five. How old are you?")], reply: '😊' },
    { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Hi! How old are you?' }], reply: '👍' }),
  // After the party the new acquaintance asks for the email; the review: the teacher asks everyone in the course group.
  u2d8_c12: writeSame('u2d8_c12', 'W1.cavab',
    { ...ACQUAINTANCE, lines: [say("Hi! What's your email?")], reply: 'Thanks!' },
    group('Kursun qrupu', 6, 'other', 'Hello! Email, please.', 'G', '👍')),
};

// ── W1.sesli, the old content word for word: the voice message is the old card's audio (strangerF) ──
const sameSesli: Record<string, ScreenOverride> = {
  u2d1a_c11: writeSame('u2d1a_c11', 'W1.sesli', { ...NORA, lines: [], reply: '👍' }, { ...ACQUAINTANCE, lines: [], reply: '👍' }),
  u2d7a_c10: writeSame('u2d7a_c10', 'W1.sesli', { ...NORA, lines: [], reply: '👍' }, { ...ACQUAINTANCE, lines: [], reply: '👍' }),
  u2d8_c08: writeSame('u2d8_c08', 'W1.sesli', { ...ACQUAINTANCE, lines: [], reply: "Yes, that's right." }, { ...ACQUAINTANCE, lines: [], reply: "Yes, that's right." }),
};

// ── New content (NEW_CONTENT in check-screens) ──

// W1.cavab u2d1b_c09 (old match “Cavab cütü”, counting on): the bus is late, the course group plays a counting game —
// İlora writes three numbers, the learner writes the next three in words; Lamir cheers. Review: counting back, Lamir
// starts, İlora cheers. Digits are not words (spelling); any other answer gets the old card's explanation.
const c09 = card<Old<WriteTask>>('u2d1b_c09') as unknown as Old<{ why: string; hint: string; variants: Variant[] }>;
const SEP = String.raw`[\s,.!-]+`;
const inWords = (n: string): Variant => ({ match: { pattern: String.raw`\d` }, kind: 'spelling', short: 'Rəqəmləri sözlə yaz.',
  explain: ex(n, 'Oyunda hər kəs rəqəmləri sözlə yazır.', `${n} — sözlə; rəqəmlə yox.`, n) });
const countOn: ScreenOverride = {
  type: 'write', screen: 'W1.cavab', title: 'Cavab yaz', why: c09.why, hint: c09.hint, placeholder: 'Mesajını yaz',
  prompt: 'Avtobus gecikir. Kursun qrup çatında say oyunu oynayırsınız.\nHər kəs sıra ilə üç rəqəm yazır. Növbə sənindir.',
  chat: group('Kursun qrupu', 3, 'G', 'One, two, three…', 'B', '🎉'),
  rule: said(String.raw`^four${SEP}five${SEP}six[\s.!]*$`, 'Four, five, six!'),
  variants: [inWords('Four, five, six!'),
    other('Sıranın davamını yaz: üç rəqəm.', ex('Four, five, six!', 'Üçdən sonra dörd, beş, altı gəlir.', 'One, two, three → four, five, six.', 'Four, five, six!'))],
  review: {
    screen: 'W1.cavab', title: 'Cavab yaz', why: c09.review.why, hint: c09.review.hint, placeholder: 'Mesajını yaz',
    prompt: 'Dərsdən sonra qrup çatında oyun: geriyə sayırsınız.\nHər kəs üç rəqəm yazır. Növbə sənindir.',
    chat: group('Kursun qrupu', 3, 'B', 'Ten, nine, eight…', 'G', '👏'),
    rule: said(String.raw`^seven${SEP}six${SEP}five[\s.!]*$`, 'Seven, six, five!'),
    variants: [inWords('Seven, six, five!'),
      other('Geriyə say: üç rəqəm.', ex('Seven, six, five!', 'Geriyə sayanda hər rəqəm bir azalır: səkkizdən sonra yeddi.', 'Ten, nine, eight → seven, six, five.', 'Seven, six, five!'))],
  },
};

// W1.cavab u2d7a_c09 (old match “Cavab cütü”, eleven–twenty): the gym group counts the reps together — Lamir wrote
// two numbers, the learner writes the next one in words; İlora cheers. Review: counting back, İlora starts.
const g09 = card<Old<WriteTask>>('u2d7a_c09') as unknown as Old<{ why: string; hint: string }>;
const countReps: ScreenOverride = {
  type: 'write', screen: 'W1.cavab', title: 'Cavab yaz', why: g09.why, hint: g09.hint, placeholder: 'Mesajını yaz',
  prompt: 'Zalın qrup çatında təkrarları birlikdə sayırsınız.\nSıra səndədir: saymağı davam etdir.',
  chat: group('Zalın qrupu', 3, 'B', 'Eighteen, nineteen…', 'G', '💪'),
  rule: said(String.raw`^twenty[\s.!]*$`, 'Twenty!'),
  variants: [inWords('Twenty!'),
    other('On doqquzdan sonra hansı rəqəm gəlir?', ex('Twenty!', 'Hər sıra son rəqəmdən sonra davam edir.', 'Nineteen… → twenty.', 'Eighteen, nineteen, twenty!'))],
  review: {
    screen: 'W1.cavab', title: 'Cavab yaz', why: g09.review.why, hint: g09.review.hint, placeholder: 'Mesajını yaz',
    prompt: 'İndi qrupda geriyə sayırsınız.\nSıra səndədir: saymağı davam etdir.',
    chat: group('Zalın qrupu', 3, 'G', 'Thirteen, twelve…', 'B', '👍'),
    rule: said(String.raw`^eleven[\s.!]*$`, 'Eleven!'),
    variants: [inWords('Eleven!'),
      other('On ikidən əvvəl hansı rəqəm gəlir?', ex('Eleven!', 'Geriyə sayanda hər sıra bir rəqəm azalır.', 'Twelve… → eleven.', 'Twenty, nineteen, eighteen!'))],
  },
};

// W1.sesli u2d3b_c17 (old choice “Dinlə və seç”, D7 / C7 / G7): Nora bought the train tickets and says the learner's
// seat in a voice message (strangerF, her recording); the learner writes it back so she can check — “Is that right?”
// may follow. The old options are now its mistakes (a letter heard wrong = hearing), with the old explanations.
// Review: Nora's tickets back, the car B3.
const d17 = card<Old<ChoiceTask>>('u2d3b_c17');
const seat = (letter: string, num: string) => String.raw`^(?:it'?s\s+)?${letter}[\s,.-]*(?:${num})[\s.!?]*(?:(?:is that right|thank you|thanks)[\s.!?]*)?$`;
const heardAs = (vs: ChoiceTask['variants'], option: string, letter: string, num: string): Variant => {
  const v = vs.find(x => 'option' in x.match && x.match.option === option)!;
  return { match: { pattern: seat(letter, num) }, kind: 'hearing', short: v.short, explain: v.explain };
};
const seatMessage: ScreenOverride = {
  type: 'write', screen: 'W1.sesli', title: 'Səsli mesaja yaz', why: d17.why, hint: d17.hint, placeholder: 'Yerini yaz',
  prompt: 'Nora qatar biletlərini aldı, səsli mesajla sənin yerini deyir.\nYerini ona yaz ki, düz eşitdiyini yoxlasın.',
  audio: d17.audio, chat: { ...NORA, lines: [], reply: "Yes, that's right." },
  rule: said(seat('d', '7|seven'), 'D7', 'D, seven. Is that right?'),
  variants: [heardAs(d17.variants, 'C7', 'c', '7|seven'), heardAs(d17.variants, 'G7', 'g', '7|seven'),
    other('Hərfi və rəqəmi yoxla.', ex('D7', 'Səsdə əvvəl hərf, sonra rəqəm gəlir: “di”, seven.', 'D — di; seven — 7.', 'D, seven.'))],
  review: {
    screen: 'W1.sesli', title: 'Səsli mesaja yaz', why: d17.review.why, hint: d17.review.hint, placeholder: 'Vaqonu yaz',
    prompt: 'Nora geri dönüş biletlərini də aldı.\nSəsli mesajla sənin vaqonunu deyir. Vaqonu ona yaz ki, yoxlasın.',
    audio: d17.review.audio, chat: { ...NORA, lines: [], reply: "Yes, that's right." },
    rule: said(seat('b', '3|three'), 'B3', 'B, three. Is that right?'),
    variants: [heardAs(d17.review.variants, 'P3', 'p', '3|three'), heardAs(d17.review.variants, 'D3', 'd', '3|three'),
      other('Hərfi və rəqəmi yoxla.', ex('B3', 'Səsdə əvvəl hərf, sonra rəqəm gəlir: “bi”, three.', 'B — bi; three — 3.', 'B, three.'))],
  },
};

// W1.forma u2d6_c12 / u2d8_c10: the old forms (FormSheet) on the W1 screen, as the pilot u2d5_c05; fields, rules and
// explanations are the old card's. Own data takes any name, so only a typical slip gets its own line: an email with the
// words “at” / “dot” (spelling, the u2d6_c17 explanation) and an age with “have” / “years” (AGE_MISTAKES, literal).
const emailWords = (field: string): Variant => ({ field, match: { pattern: String.raw`\bat\b|\bdot\b` }, kind: 'spelling', short: 'Sözlər yox, işarələr yaz: @ və nöqtə.',
  explain: ex('nadia@mail.com', '“at” @ ilə, “dot” nöqtə ilə yazılır.', 'at — @; dot — nöqtə.', "It's N-A-D-I-A at mail dot com.") });
const ageSlips = (field: string): Variant[] => AGE_MISTAKES.map((v, i) => ({ ...v, field, kind: i === 0 ? 'literal' as const : 'missing' as const }));
function formOver(id: string, extra: (vs: Old<TwoTask>) => [Variant[], Variant[]]): ScreenOverride {
  const o = card<TwoTask>(id);
  const [main, rev] = extra(o);
  return {
    type: 'two', screen: 'W1.forma', title: o.title, why: o.why, hint: o.hint, form: o.form, fields: o.fields, prompt: o.prompt,
    variants: [...main, ...o.variants],
    review: { screen: 'W1.forma', title: o.review.title, why: o.review.why, hint: o.review.hint, form: o.review.form, fields: o.review.fields, prompt: o.review.prompt, variants: [...rev, ...o.review.variants] },
  };
}

// W1.iki u2d2_c13: the old two-message thread (ask the number, then check it) with Lamir; the review with İlora (their
// own portraits and recordings of “Hi! 👋”; the numbers they send back are digits, never sounded). The fields, rules and
// explanations are the old card's; a check before the question is the order mistake.
const c13 = card<TwoTask>('u2d2_c13');
const REVIEW_PAIR = "What's your phone number? → 055 742 18 90? Is that right?";
const swapNote: Variant = { match: { swapped: true }, kind: 'order', short: 'Əvvəl nömrəni soruş, sonra yoxla.',
  explain: ex("What's your phone number? → 055 637 20 41? Is that right?", 'Nömrəni yoxlamaq üçün əvvəl onu öyrənməlisən: birinci mesaj sualdır.', 'Birinci: What’s your phone number? İkinci: nömrə + Is that right?', "Hi! What's your phone number?") };
// gradeTwo spots a swap only for greet / farewell, so the first field names the check written before the question
// (the kind is recorded once, on the first field, as gradeTwo does for a swap).
const inPlaceOf = (sw: Variant, answers: string): Variant[] => [
  { field: 'u2d2_c13a', match: { pattern: String.raw`\bis (?:that|it) (?:right|correct)\b` }, kind: 'order', short: sw.short, explain: { ...sw.explain, answers } },
];
const askAndCheck: ScreenOverride = {
  type: 'two', screen: 'W1.iki', title: c13.title, why: c13.why, hint: c13.hint, fields: c13.fields,
  prompt: '{B} sənə 👋 yazdı. Onun nömrəsi səndə yoxdur.\nİki mesaj yaz:\n1. Nömrəsini soruş.\n2. Düz yazdığını soruş.',
  thread: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Hi! 👋' }], pills: c13.thread!.pills, replies: c13.thread!.replies },
  variants: [swapNote, ...inPlaceOf(swapNote, swapNote.explain.answers), ...c13.variants],
  review: {
    screen: 'W1.iki', title: c13.review.title, why: c13.review.why, hint: c13.review.hint, fields: c13.review.fields,
    prompt: '{G} idman zalında sənə 👋 yazdı. Onun nömrəsi səndə yoxdur.\nİki mesaj yaz:\n1. Nömrəsini soruş.\n2. Düz yazdığını soruş.',
    thread: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Hi! 👋' }], pills: c13.review.thread!.pills, replies: c13.review.thread!.replies },
    variants: [{ ...swapNote, explain: { ...swapNote.explain, answers: REVIEW_PAIR } }, ...inPlaceOf(swapNote, REVIEW_PAIR), ...c13.review.variants],
  },
};

// ── Pool cards (POOL_VE_REVIEW_XERITESI.csv, unit 2): the old choice becomes writing; its wrong options are now its
// mistakes, with kinds. NEW_CONTENT. ──
type Opt = { option: string; pattern: string; kind: NonNullable<Variant['kind']> };
/** The old option's own short and explanation, now matched in the written answer. */
const fromOptions = (vs: ChoiceTask['variants'], opts: Opt[]): Variant[] => opts.map(({ option, pattern, kind }) => {
  const v = vs.find(x => 'option' in x.match && x.match.option === option)!;
  return { match: { pattern }, kind, short: v.short, explain: v.explain };
});
const ASK = String.raw`^(?:(?:hi|hello|excuse me)[,!.]?\s*)?(?:nice to meet you[!.]?\s*)?`;

// W1.cavab b2_d2_p2 (“Təsdiq et”): İlora wrote the learner's number down and checks it; the number is in the task text
// (a fact to compare, not the answer). “No …” when the numbers are the same is a mistake of the situation (AGENTS 21).
// Review: Lamir, another number.
const p22 = card<ChoiceTask>('b2_d2_p2');
const sameNumber = (n: string): Variant => ({ match: { pattern: String.raw`^no\b` }, kind: 'situation', short: 'Nömrələr eynidir — o düz yazıb.',
  explain: ex("Yes, that's right.", `Onun yazdığı nömrə səninkidir: ${n}.`, "Is that right? — Yes, that's right.", "Yes, that's right.") });
const onlyYes: Variant = { match: { words: ['yes', 'yeah', 'yep'] }, kind: 'missing', short: "Tam cavab ver: Yes, that's right.",
  explain: ex("Yes, that's right.", 'Təkcə “yes” azdır. Nömrənin düz olduğunu tam ifadə ilə təsdiqlə.', "Is that right? — Yes, that's right.", "Yes, that's right.") };
const confirmNumber: ScreenOverride = {
  type: 'write', screen: 'W1.cavab', title: 'Cavab yaz', why: p22.why, hint: 'Nömrələri tutuşdur. Onun sualına cavab ver.', placeholder: 'Cavabını yaz',
  prompt: '{G} sənin nömrəni telefonuna yazdı və mesajla yoxlayır.\nSənin nömrən: 050 321 45 67. Ona cavab yaz.',
  chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: '050 321 45 67? Is that right?' }], reply: '👍' },
  rule: goal(['confirmYes'], ["Yes, that's right."]),
  variants: [onlyYes, ...fromOptions(p22.variants, [
    { option: 'No problem.', pattern: String.raw`\bno problem\b`, kind: 'reply' }, { option: 'You too.', pattern: String.raw`\byou too\b`, kind: 'reply' }]), sameNumber('050 321 45 67'),
  other("Nömrə düzdür. Bunu ona de.", ex("Yes, that's right.", 'Nömrə düzdür, ona görə razılıq bildirirsən.', "Is that right? — Yes, that's right.", "Yes, that's right."))],
  review: {
    screen: 'W1.cavab', title: 'Cavab yaz', why: p22.review.why, hint: 'Nömrələri tutuşdur. Onun sualına cavab ver.', placeholder: 'Cavabını yaz',
    prompt: '{B} sənin nömrəni telefonuna yazdı və mesajla yoxlayır.\nSənin nömrən: 055 219 03 88. Ona cavab yaz.',
    chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: '055 219 03 88? Is that right?' }], reply: '👍' },
    rule: goal(['confirmYes'], ["Yes, that's right."]),
    variants: [onlyYes, ...fromOptions(p22.review.variants, [
      { option: 'Thank you!', pattern: String.raw`\bthank`, kind: 'reply' }, { option: 'Excuse me.', pattern: String.raw`\bexcuse me\b`, kind: 'reply' }]), sameNumber('055 219 03 88'),
    other("Nömrə düzdür. Bunu ona de.", ex("Yes, that's right.", 'Nömrə düzdür, ona görə razılıq bildirirsən.', "Is that right? — Yes, that's right.", "Yes, that's right."))],
  },
};

// W1.cavab b2_d5_p3 (“Nə soruşursan?”): İlora writes; her first name is known, her last name is not. Review: the new
// acquaintance (the woman with glasses) — her last name is known, her first name is not.
const p53 = card<ChoiceTask>('b2_d5_p3');
const askLast: ScreenOverride = {
  type: 'write', screen: 'W1.cavab', title: 'Cavab yaz', why: p53.why, hint: p53.hint, placeholder: 'Mesajını yaz',
  prompt: '{G} sənə yazdı. Onun adını bilirsən, soyadını bilmirsən.\nOndan soruş.',
  chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Hi!' }], reply: '😊' },
  rule: goal(['askLastName'], ["What's your last name?", "Hi! What's your last name?"]),
  variants: [...fromOptions(p53.variants, [
    { option: "What's your first name?", pattern: String.raw`\bfirst name\b`, kind: 'meaning' }, { option: 'How are you?', pattern: String.raw`\bhow are you\b`, kind: 'meaning' }]),
  other('Soyadını soruş.', ex("What's your last name?", 'Soyadı soruşanda last name deyilir.', 'first name — ad; last name — soyad.', "Hi! What's your last name?"))],
  review: {
    screen: 'W1.cavab', title: 'Cavab yaz', why: p53.review.why, hint: 'Düşün: tanışının hansı məlumatını artıq bilirsən, hansını bilmirsən?', placeholder: 'Mesajını yaz',
    prompt: 'Yeni tanışın sənə yazdı. Onun soyadını bilirsən, adını bilmirsən.\nOndan soruş.',
    chat: { ...ACQUAINTANCE, lines: [say('Hello!')], reply: '😊' },
    rule: said(String.raw`${ASK}what(?:'?s|\s+is)\s+your\s+first\s+name\s*\??$`, "What's your first name?", "Hello! What's your first name?"),
    variants: [...fromOptions(p53.review.variants, [
      { option: "What's your last name?", pattern: String.raw`\blast name\b`, kind: 'meaning' }, { option: 'How are you?', pattern: String.raw`\bhow are you\b`, kind: 'meaning' }]),
    other('Adını soruş.', ex("What's your first name?", 'Adı soruşanda first name deyilir.', 'first name — ad; last name — soyad.', "Hello! What's your first name?"))],
  },
};

// W1.sesli b2_d6_p1 (“Dinlə və anla”): the new acquaintance says her email in a voice message (the old audio, strangerF);
// the learner writes it back so she can check. The old options are now the symbol mistakes (spelling). Review: Nora.
const p61 = card<ChoiceTask>('b2_d6_p1');
const mailRule = (n: string) => said(String.raw`^(?:it'?s\s+)?${n}@mail\.com[\s.!?]*(?:is that right[\s.!?]*)?$`, `${n}@mail.com`, `${n}@mail.com? Is that right?`);
const mailSlips = (vs: ChoiceTask['variants'], n: string): Variant[] => [
  ...fromOptions(vs, [{ option: `${n}.mail@com`, pattern: String.raw`${n}\.mail@`, kind: 'spelling' }, { option: `${n}@mail-com`, pattern: String.raw`@mail-com`, kind: 'spelling' }]),
  { match: { pattern: String.raw`\bat\b|\bdot\b` }, kind: 'spelling', short: 'Sözlər yox, işarələr yaz: @ və nöqtə.', explain: ex(`${n}@mail.com`, '“at” @ ilə, “dot” nöqtə ilə yazılır.', 'at — @; dot — nöqtə.', `${n} at mail dot com`) },
  other('Ünvanı yoxla.', ex(`${n}@mail.com`, 'at — @, dot — nöqtə.', 'at — @; dot — .', `${n} at mail dot com`)),
];
const mailBack: ScreenOverride = {
  type: 'write', screen: 'W1.sesli', title: 'Səsli mesaja yaz', why: p61.why, hint: p61.hint, placeholder: 'E-poçt ünvanı',
  prompt: 'Yeni tanışın səsli mesajla e-poçtunu deyir.\nÜnvanı ona yaz ki, yoxlasın.', audio: p61.audio,
  chat: { ...ACQUAINTANCE, lines: [], reply: "Yes, that's right." }, rule: mailRule('nine'), variants: mailSlips(p61.variants, 'nine'),
  review: {
    screen: 'W1.sesli', title: 'Səsli mesaja yaz', why: p61.review.why, hint: p61.review.hint, placeholder: 'E-poçt ünvanı',
    prompt: 'Nora səsli mesajla e-poçtunu deyir.\nÜnvanı ona yaz ki, yoxlasın.', audio: p61.review.audio,
    chat: { ...NORA, lines: [], reply: "Yes, that's right." }, rule: mailRule('ten'), variants: mailSlips(p61.review.variants, 'ten'),
  },
};

// W1.ilk b2_d6_p2 / b2_d8_p2: an empty chat with Lamir (review İlora) — the learner opens it with the question; the
// friend only reacts (emoji). The old wrong options are the meaning mistakes.
const p62 = card<ChoiceTask>('b2_d6_p2'), p82 = card<ChoiceTask>('b2_d8_p2');
const firstAsk = (who: 'G' | 'B', reply: string): Chat => ({ partner: `{${who}}`, from: who, lines: [], reply });
const askMail: ScreenOverride = {
  type: 'write', screen: 'W1.ilk', title: 'İlk mesaj', why: p62.why, hint: p62.hint, placeholder: 'Mesajını yaz',
  prompt: 'Dərsin faylını {B} ilə bölüşmək istəyirsən. Onun e-poçtunu bilmirsən.\nİlk mesajı sən yaz.',
  chat: firstAsk('B', '👍 📧'), rule: goal(['askEmail'], ["What's your email?", "Hi! What's your email?"]),
  variants: [...fromOptions(p62.variants, [
    { option: "What's your last name?", pattern: String.raw`\blast name\b`, kind: 'meaning' }, { option: 'How do you spell it?', pattern: String.raw`\bspell\b`, kind: 'meaning' }]),
  other('E-poçtunu soruş.', ex("What's your email?", 'Fayl göndərmək üçün onun e-poçtu lazımdır.', 'What’s your email? — e-poçtun nədir?', "Hi! What's your email?"))],
  review: {
    screen: 'W1.ilk', title: 'İlk mesaj', why: p62.review.why, hint: 'Düşün: ev tapşırığını necə göndərəcəksən?', placeholder: 'Mesajını yaz',
    prompt: 'Ev tapşırığını {G} ilə e-poçtla bölüşəcəksən. Onun e-poçtunu bilmirsən.\nİlk mesajı sən yaz.',
    chat: firstAsk('G', '😊 📧'), rule: goal(['askEmail'], ["What's your email?", "Hi! What's your email?"]),
    variants: [...fromOptions(p62.review.variants, [
      { option: "What's your phone number?", pattern: String.raw`\bphone\b`, kind: 'meaning' }, { option: 'Is that right?', pattern: String.raw`\bis that right\b`, kind: 'meaning' }]),
    other('E-poçtunu soruş.', ex("What's your email?", 'Tapşırıq e-poçtla göndərilir, ona görə ünvanını soruşursan.', 'What’s your email? — e-poçtun nədir?', "Hi! What's your email?"))],
  },
};
const askBlank: ScreenOverride = {
  type: 'write', screen: 'W1.ilk', title: 'İlk mesaj', why: p82.why, hint: p82.hint, placeholder: 'Mesajını yaz',
  prompt: '{B} kursun formasını onlayn göndərdi. Yaş xanası boş qalıb.\nOna ilk mesajı sən yaz.',
  chat: firstAsk('B', '👍'), rule: goal(['askAge'], ['How old are you?', 'Hi! How old are you?']),
  variants: [...fromOptions(p82.variants, [
    { option: "What's your email?", pattern: String.raw`\bemail\b`, kind: 'meaning' }, { option: 'How are you?', pattern: String.raw`^(?:(?:hi|hello)[,!.]?\s*)?how are you\b`, kind: 'meaning' }]),
  other('Boş xananı soruş.', ex('How old are you?', 'Yaşı How old are you? ilə soruşursan.', 'How are you? — hal; How old are you? — yaş.', 'Hi! How old are you?'))],
  review: {
    screen: 'W1.ilk', title: 'İlk mesaj', why: p82.review.why, hint: p82.review.hint, placeholder: 'Mesajını yaz',
    prompt: '{G} kursun formasını onlayn göndərdi. E-poçt xanası boş qalıb.\nOna ilk mesajı sən yaz.',
    chat: firstAsk('G', '😊'), rule: goal(['askEmail'], ["What's your email?", "Hi! What's your email?"]),
    variants: [...fromOptions(p82.review.variants, [
      { option: 'How old are you?', pattern: String.raw`\bhow old\b`, kind: 'meaning' }, { option: 'Can you spell it, please?', pattern: String.raw`\bspell\b`, kind: 'meaning' }]),
    other('Boş xananı soruş.', ex("What's your email?", 'E-poçtu What’s your email? ilə soruşursan.', 'email — e-poçt; How old — yaş.', "Hi! What's your email?"))],
  },
};

// W1.ilk u2d1b_c11 (old write “Rəqəmi yaz”, eight / nine): the learner sees the bus number and opens the chat with İlora,
// who does not know which bus to take — the number in words (digits = spelling). The number stays in the task text, as on
// the old card (W1.ilk has no picture). Review: Lamir, the ticket's 9.
const b11 = card<WriteTask>('u2d1b_c11');
const busRule = (n: string) => said(String.raw`^(?:(?:hi|hello)[,!.]?\s*)?(?:it'?s\s+)?${n}[\s.!]*$`, `${n[0].toUpperCase()}${n.slice(1)}!`, `Hi! ${n[0].toUpperCase()}${n.slice(1)}!`);
const busNumber: ScreenOverride = {
  type: 'write', screen: 'W1.ilk', title: 'İlk mesaj', why: b11.why, hint: b11.hint, placeholder: 'Rəqəmi sözlə yaz',
  prompt: 'Dayanacaqdakı lövhədə “8” yazılıb. {G} hansı avtobusa minəcəyini bilmir.\nİlk mesajı sən yaz: nömrəni sözlə.',
  chat: { partner: '{G}', from: 'G', lines: [], reply: '👍 🚌' }, rule: busRule('eight'),
  variants: [inWords('Eight!'), ...b11.variants],
  review: {
    screen: 'W1.ilk', title: 'İlk mesaj', why: b11.review.why, hint: b11.review.hint, placeholder: 'Rəqəmi sözlə yaz',
    prompt: 'Biletində “9” yazılıb. {B} hansı avtobusa minəcəyini bilmir.\nİlk mesajı sən yaz: nömrəni sözlə.',
    chat: { partner: '{B}', from: 'B', lines: [], reply: '👍 🚌' }, rule: busRule('nine'),
    variants: [inWords('Nine!'), ...b11.review.variants],
  },
};

/** Faza 4 G1: Bölmə 2's W1 overrides (merged into SCREEN_OVERRIDES[2] by src/data/screens/index.ts). */
export const unit2W1Screens: Record<string, ScreenOverride> = {
  ...sameCavab,
  ...sameSesli,
  u2d1b_c09: countOn,
  u2d7a_c09: countReps,
  u2d3b_c17: seatMessage,
  u2d6_c12: formOver('u2d6_c12', () => [[emailWords('u2d6_c12c')], [emailWords('u2d6_c12c')]]),
  u2d8_c10: formOver('u2d8_c10', () => [[...ageSlips('u2d8_c10d')], [...ageSlips('u2d8_c10d'), emailWords('u2d8_c10c')]]),
  u2d2_c13: askAndCheck,
  b2_d2_p2: confirmNumber,
  b2_d5_p3: askLast,
  b2_d6_p1: mailBack,
  b2_d6_p2: askMail,
  b2_d8_p2: askBlank,
  u2d1b_c11: busNumber,
};
