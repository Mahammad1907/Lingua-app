// Faza 3 (19 Dec 2026, owner): Bölmə 1 lessons d7–d8 moved onto the existing V2 modes. One file per lesson group so the
// group agents work in parallel; helpers come from ./unit1. Every id here waits in F3_D78 (src/config/screensPilot.ts)
// until the group is checked; then it leaves the list.
// Canon (owner via Codex, 19 Dec 2026): no Tessa in Bölmə 1–3 — the map's Tessa / `friend` rows use İlora, Lamir, Nora
// or the unnamed helpers. Every line is a recording the app already has, in its speaker's own voice (no new audio).
import { ex, goal, insteadOf, other, pick } from '../unit1/build';
import { lesson7 } from '../unit1/lesson7';
import { lesson8 } from '../unit1/lesson8';
import type { DesignLesson, Variant, VoiceTask, WriteTask } from '../designLessonTypes';
import type { ScreenOverride } from './index';
import { DRAFT_MISTAKES, FINE_MISTAKES, feelingBack, fieldOf } from './unit1';

type Old<T> = T & { review: Omit<T, 'id' | 'number' | 'type'> };
function oldCard<T>(lesson: DesignLesson, id: string): Old<T> { return lesson.cards.find(c => c.id === id) as Old<T>; }

/** A V2 speaking screen over an old voice card of `lesson` (as unit1 voiceOver, which reads Dərs 4): the old card's content
 *  word for word; the task text and the new fields (situation, reaction, channel) come from the plan. */
function speakOver(lesson: DesignLesson, id: string, screen: VoiceTask['screen'], extra: Partial<VoiceTask>, review: Partial<VoiceTask>): ScreenOverride {
  const { id: _id, number: _n, hintAssists: _h, review: oldReview, ...rest } = oldCard<VoiceTask>(lesson, id);
  return { ...rest, ...extra, screen, review: { ...oldReview, ...review, screen } };
}
/** A V2 chat screen over an old write card of `lesson`, its content word for word (only the chat and the parts are new). */
function writeOver(lesson: DesignLesson, id: string, screen: WriteTask['screen'], extra: Partial<WriteTask>, review: Partial<WriteTask>): ScreenOverride {
  const { id: _id, number: _n, hintAssists: _h, review: oldReview, ...rest } = oldCard<WriteTask>(lesson, id);
  return { ...rest, ...extra, screen, review: { ...oldReview, ...review, screen } };
}

// “Bir hissə qaldı” of a one-phrase request (S1 asks for two parts): the request itself and saying it politely (the old
// card's why: “nəzakətlə”). The polite part does not count in an answer that asks for the other thing (“again” in the
// slow task, “slow” in the repeat task): that answer is the task's own mistake, never “Bir hissə qaldı”.
const politeBut = (not: string) => ({ pattern: String.raw`^(?![\s\S]*\b(?:${not}))[\s\S]*\b(?:please|sorry)\b`, done: 'Nəzakətlə dedin.', todo: 'Bunu nəzakətlə de.' });
const againParts: NonNullable<VoiceTask['situation']>['parts'] = [
  { pattern: String.raw`\b(?:say\s+(?:that|it)\s+again|again|repeat)\b`, done: 'Təkrar istədin.', todo: 'Ondan bir də deməsini istə.' },
  politeBut(String.raw`slow`),
];
// d8_c12: the thanks answered, then the goodbye.
const byeParts: NonNullable<VoiceTask['situation']>['parts'] = [
  { pattern: String.raw`\b(?:you(?:'|’)?re\s+welcome|you\s+are\s+welcome|no\s+problem)\b`, done: 'Təşəkkürə cavab verdin.', todo: 'Təşəkkürə də cavab ver.' },
  { pattern: String.raw`\b(?:bye|goodbye|see\s+you)\b`, done: 'Sağollaşdın.', todo: 'Sağollaşmağı da unutma.' },
];
// d8_c09: “I don't understand” and the request to write it again (the old card's two parts).
const helpParts: WriteTask['parts'] = [
  { pattern: String.raw`\b(?:don(?:'|’)?t|do\s+not)\s+understand\b`, done: 'Başa düşmədiyini dedin.', todo: 'Başa düşmədiyini də de.' },
  { pattern: String.raw`\b(?:say\s+(?:that|it)\s+again|again|repeat)\b`, done: 'Təkrar xahiş etdin.', todo: 'Ondan bir də yazmasını xahiş et.' },
];
// d8_c04: the state, the thanks and the question asked back (the old gap card's target was the thanks).
// The state part is the good mood only (😊 / 🙂): “I'm tired …” is a situation mistake, never “Bir hissə qaldı”.
const goodState = { ...feelingBack![0], pattern: String.raw`\bI(?:'?m|’m|\s+am)\s+(?:fine|ok(?:ay)?|good|great|well)\b`,
  tried: String.raw`\b(?:fine|ok(?:ay)?|good|great|well|bad|tired|sad|sick|hungry|thirsty|busy|cold|hot|not)\b` };
const goodBack: WriteTask['parts'] = [goodState, feelingBack![1]];
const feelingThanksBack: WriteTask['parts'] = [
  goodState,
  { pattern: String.raw`\b(?:thanks|thank\s+you)\b`, done: 'Təşəkkür etdin.', todo: 'Təşəkkür etməyi unutma.' },
  feelingBack![1],
];

// W1.cavab d7_c08 (old “Sözü tamamla” I ___ understand): a message the learner cannot make sense of. The target is the
// form with don't (kind 'do'); asking for it again or more slowly does not fit a written message whose words are clear.
const DONT = goal(['dontUnderstand'], ["Sorry? I don't understand.", "I don't understand."]);
const DONT_MISTAKES: Variant[] = [
  { match: { pattern: String.raw`\bi(?:\s+am|'m|’m)?\s+not\s+understand\b` }, kind: 'do', short: '“Başa düşmürəm” deyəndə not tək işlənmir.',
    explain: ex("Sorry? I don't understand.", 'I not understand demirik, burada don’t lazımdır.', 'I’m not great — burada not; I don’t understand — burada don’t.', "I don't understand.") },
  { match: { pattern: String.raw`\bi(?:\s+am|'m|’m)\s+understand\b` }, kind: 'do', short: '“am” burada lazım deyil.',
    explain: ex("Sorry? I don't understand.", 'I am understand demirik, burada don’t lazımdır.', 'I’m not great — burada not; I don’t understand — burada don’t.', "I don't understand.") },
  { match: { pattern: String.raw`^\s*(?:sorry[?,.!]?\s*)?i\s+understand\b` }, kind: 'situation', short: 'Mesajın mənası sənə aydın deyil. Bunu de.',
    explain: ex("Sorry? I don't understand.", '“I understand” — başa düşürəm deməkdir. Sən isə mesajı başa düşmədin.', 'I understand — başa düşürəm; I don’t understand — başa düşmürəm.', "I don't understand.") },
  insteadOf('repeat', 'Mesaj qarşındadır, bir də yazsa da aydın olmayacaq. Əvvəl anlamadığını de.',
    ex("Sorry? I don't understand.", 'Mesajı oxudun, amma mənasını anlamadın. Bunu deyirsən.', 'Sorry? I don’t understand. — başa düşmürəm.', "I don't understand."), 'situation'),
  insteadOf('slow', 'Mesaj yazılıdır, sürət problem deyil. Anlamadığını de.',
    ex("Sorry? I don't understand.", 'Mesajı oxudun, amma mənasını anlamadın. Bunu deyirsən.', 'Sorry? I don’t understand. — başa düşmürəm.', "I don't understand."), 'situation'),
  other('Mesajın mənasını anlamadın. Bunu ona de.', ex("Sorry? I don't understand.", 'Mesajı başa düşməyəndə bunu deyirsən.', 'I don’t understand — başa düşmürəm.', "I don't understand.")),
];
const dontTask = (prompt: string, chat: NonNullable<WriteTask['chat']>): Omit<WriteTask, 'id' | 'number' | 'type' | 'hintAssists'> => ({
  screen: 'W1.cavab', title: 'Cavab yaz', why: 'I don’t understand — başa düşmürəm.', hint: 'Mesajın mənası sənə aydındırmı? Bunu ona de.',
  prompt, placeholder: 'Cavabını yaz', chat, rule: DONT, variants: DONT_MISTAKES,
});

// W1.sesli d8_c04 (old “Sözü tamamla” I'm fine, ___): a voice message; the answer has the state, the thanks and the
// question asked back; the voice message is in the sender's own voice (heard.who, AGENTS 22). The 😊 / 🙂 mood is a condition (FINE_MISTAKES: am-mistakes are kind 'be', “not …” contradicts it).
// The mood is good: the 'fine' goal (fine / good / great / well), or OK by the pattern — never “I'm not …” (the same rule
// as S1.novbe d4_c08, myTurn), each with the parts the task asks for.
const OK_STATE = String.raw`^(?:(?:hi|hello)[,!.]?\s+)?(?:i'm\s+|i\s+am\s+)?(?:ok|okay)[,.!]?`;
const ASK_BACK = String.raw`(?:and\s+you|how\s+(?:are|about)\s+you)\??\s*$`;
const THANKS_BACK: WriteTask['rule'] = { goals: ['fine', 'thanks', 'askFeeling'], answers: ["I'm fine, thanks. And you?", "I'm OK, thanks. And you?"],
  pattern: String.raw`${OK_STATE}\s+(?:thanks|thank\s+you)[,.!]?\s+${ASK_BACK}` };
const FINE_BACK: WriteTask['rule'] = { goals: ['fine', 'askFeeling'], answers: ["I'm fine, thanks. And you?", "I'm OK. And you?"],
  pattern: String.raw`${OK_STATE}(?:\s+(?:thanks|thank\s+you)[,.!]?)?\s+${ASK_BACK}` };
const thanksBackTask = (prompt: string, audio: string, chat: NonNullable<WriteTask['chat']>, answers: string[], who: string): Omit<WriteTask, 'id' | 'number' | 'type' | 'hintAssists'> => ({
  screen: 'W1.sesli', title: 'Səsli mesaja yaz', why: 'Halını dedin, təşəkkür etdin və sualı qaytardın.', hint: 'Mesajı dinlə: o nə soruşur? Cavabın üç hissədən ibarət olsun.',
  prompt, audio, heard: { who: chat.from as 'B' | 'G' }, placeholder: 'Cavabını yaz', chat, parts: feelingThanksBack, rule: { ...THANKS_BACK, answers },
  variants: [
    ...FINE_MISTAKES(answers[0], answers[0]).slice(0, 4),
    other('Halını de, təşəkkür et, sonra sualı qaytar.', ex(answers[0], `${who} halını soruşdu: öz halını deyirsən, təşəkkür edirsən və eyni sualı ona qaytarırsan.`, 'Halın + thanks + And you?', answers[1])),
  ],
});

// W1.cavab pool d8_p1 (old “Sən də soruş” choice And you?): the reply and the question asked back (d4_c09's two parts).
const backTask = (prompt: string, chat: NonNullable<WriteTask['chat']>, answers: string[]): Omit<WriteTask, 'id' | 'number' | 'type' | 'hintAssists'> => ({
  screen: 'W1.cavab', title: 'Sən də soruş', why: 'Halını dedin və sualı qaytardın.', hint: 'Halını de, sonra eyni sualı ona qaytar.',
  prompt, placeholder: 'Cavabını yaz', chat, parts: goodBack, rule: { ...FINE_BACK, answers }, variants: [...DRAFT_MISTAKES(answers[0]).slice(0, 3), ...FINE_MISTAKES(answers[0], answers[0]).slice(2, 4), ...DRAFT_MISTAKES(answers[0]).slice(3)],
});

export const unit1D78Screens: Record<string, ScreenOverride> = {
  // ── Dərs 7 ──
  // S1 “Danış” d7_c11: Lamir at a loud café (his close face), the music drowns him; the learner asks again. He then says it again (his
  // own recording). The review: at a noisy bus stop.
  d7_c11: speakOver(lesson7, 'd7_c11', 'S1.cavab', {
    prompt: 'Kafedə musiqi çox səslidir. {B} nəsə dedi, amma sən heç nə eşitmədin.\nOna cavab ver.', channel: 'face', reply: 'Hello! How are you?',
    situation: { who: '{B}', parts: againParts, samples: ['Sorry? Say that again, please.', 'Say that again, please.'] },
  }, {
    prompt: 'Avtobus dayanacağında maşınlar çox səs salır. {B} nəsə dedi, eşitmədin.\nOna cavab ver.', channel: 'face', reply: 'Hi! How are you?',
    situation: { who: '{B}', parts: againParts, samples: ['Say that again, please.', 'Sorry? Say that again, please.'] },
  }),
  // W1.cavab d7_c08: İlora writes only emojis (Lamir speaks in d7_c11 just before); the review: Lamir in the evening.
  d7_c08: {
    type: 'write', ...dontTask('{G} sənə emojilərdən ibarət qəribə bir mesaj yazdı.\nOna cavab yaz.', { partner: '{G}', from: 'G', lines: [{ from: 'G', text: '🦒🚲🍕❓' }], reply: '😄' }),
    review: dontTask('Axşam {B} sənə emojilərdən ibarət uzun bir mesaj yazdı.\nOna cavab yaz.', { partner: '{B}', from: 'B', lines: [{ from: 'B', text: '🐙🎻🌵🚀❓' }], reply: '😂' }),
  },

  // ── Dərs 8 ──
  // W1.sesli d8_c04: on his way to the party Lamir sends a voice message; the review: İlora after the party.
  d8_c04: {
    type: 'write', ...thanksBackTask('{B} ziyafətə gəlir və yoldan sənə səsli mesaj göndərdi.\nSənin əhvalın: 😊. Cavab yaz, sonra sualı ona qaytar.', 'Hello! How are you?',
      { partner: '{B}', from: 'B', lines: [], reply: '👍' }, ["I'm fine, thanks. And you?", "I'm OK, thanks. And you?"], '{B}'),
    review: thanksBackTask('Ziyafətdən sonra axşam {G} sənə səsli mesaj göndərdi.\nSənin əhvalın: 🙂. Cavab yaz, sonra sualı ona qaytar.', 'Hi! How are you?',
      { partner: '{G}', from: 'G', lines: [], reply: '😊' }, ["I'm OK, thanks. And you?", "I'm fine, thanks. And you?"], '{G}'),
  },
  // L1 “Kimə?” d8_c05 (old “Kim nə dedi?” Excuse me / Sorry / No problem): the course break; the one who calls you
  // (Excuse me) gets the tea. The map had Tessa (`friend`): Nora instead (canon, 19 Dec 2026). The review: friends at the
  // café, water, another order and target.
  d8_c05: {
    type: 'choice', screen: 'L1.kime', title: 'Çayı ona ver',
    why: 'Excuse me — diqqət çəkmək üçündür.', hint: 'Hər sözü sonuna qədər dinlə.',
    prompt: 'Kursda fasilədir, çay səndədir.\nBiri səni çağırır. Dinlə və çayı ona ver.',
    give: { place: 'course', item: 'tea', thanks: 'Thank you!', narrowNote: 'Üzr istəmək və çağırmaq başqa sözlərdir. Diqqətlə dinlə.', people: [
      { label: '{G}', art: 'ilora', voice: 'girl', line: 'Sorry!' },
      { label: 'Nora', art: 'bun', voice: 'strangerF', line: 'Thanks!' },
      { label: '{B}', art: 'lamir', voice: 'boy', line: 'Excuse me.' },
    ] },
    options: ['{G}', 'Nora', '{B}'], answer: '{B}', fewerDrop: ['Nora'],
    variants: [
      pick('{G}', '{G} üzr istəyir. Səni çağıran başqasıdır.',
        ex('{B} — Excuse me.', '{G} “Sorry!” deyir: bu, üzrdür. {B} “Excuse me” deyir: diqqətini çəkir, səni çağırır.', 'Excuse me — diqqət; Sorry — üzr.', 'Excuse me.'), 'hearing'),
      pick('Nora', 'Nora təşəkkür edir. Səni çağıran başqasıdır.',
        ex('{B} — Excuse me.', 'Nora “Thanks!” deyir: bu, təşəkkürdür. {B} “Excuse me” deyir: diqqətini çəkir, səni çağırır.', 'Excuse me — diqqət; Thanks — təşəkkür.', 'Excuse me.'), 'hearing'),
    ],
    review: {
      title: 'Suyu ona ver', screen: 'L1.kime',
      why: 'Excuse me — diqqət çəkmək üçündür.', hint: 'Hər sözü sonuna qədər dinlə.',
      prompt: 'Kafedə dostlarınla oturmusan, su səndədir.\nBiri səni çağırır. Dinlə və suyu ona ver.',
      give: { place: 'cafe', item: 'water', thanks: 'Thank you!', narrowNote: 'Üzr istəmək və çağırmaq başqa sözlərdir. Diqqətlə dinlə.', people: [
        { label: 'Nora', art: 'bun', voice: 'strangerF', line: 'Sorry!' },
        { label: '{G}', art: 'ilora', voice: 'girl', line: 'Excuse me.' },
        { label: '{B}', art: 'lamir', voice: 'boy', line: 'Thanks!' },
      ] },
      options: ['Nora', '{G}', '{B}'], answer: '{G}', fewerDrop: ['{B}'],
      variants: [
        pick('Nora', 'Nora üzr istəyir. Səni çağıran başqasıdır.',
          ex('{G} — Excuse me.', 'Nora “Sorry!” deyir: bu, üzrdür. {G} “Excuse me” deyir: diqqətini çəkir, səni çağırır.', 'Excuse me — diqqət; Sorry — üzr.', 'Excuse me.'), 'hearing'),
        pick('{B}', '{B} təşəkkür edir. Səni çağıran başqasıdır.',
          ex('{G} — Excuse me.', '{B} “Thanks!” deyir: bu, təşəkkürdür. {G} “Excuse me” deyir: diqqətini çəkir, səni çağırır.', 'Excuse me — diqqət; Thanks — təşəkkür.', 'Excuse me.'), 'hearing'),
      ],
    },
  },
  // R1 “Kimə?” d8_c06 (old “Səhnədə tap” Goodbye / Hello): the party at your home (d8_c12) — the cards you will say to the
  // guests. The existing R1 cut-outs: Nora (bun), Ali (curly — the same guest as d4_c02) and the guest with glasses; no
  // new picture (the map's G2 scene is not needed). The review: the party ends, another order and other cards.
  d8_c06: {
    type: 'drag', screen: 'R1.kime', title: 'Kartları qonaqlara ver',
    why: 'Gələnə salam, gedənə sağollaşma, təşəkkürə cavab.',
    hint: 'Qonağa bax: gəlir, gedir, yoxsa sənə nəsə deyir?',
    prompt: 'Ziyafət sənin evindədir. Qonaqlara nə deyəcəyini kartlara yazmısan.\nHər kartı uyğun qonağa ver.',
    people: [{ id: 'nora', label: 'Nora' }, { id: 'ali', label: 'Ali' }, { id: 'glasses', label: 'Ad kartı boş olan qonaq' }],
    guests: { nora: { art: 'bun', door: 'in' }, ali: { art: 'curly', says: 'Bye!' }, glasses: { art: 'glasses', blankBadge: true, says: 'Thank you!' } },
    chips: ["You're welcome.", 'Hello!', 'Goodbye!'],
    answers: { nora: 'Hello!', ali: 'Goodbye!', glasses: "You're welcome." },
    helpPlace: 'nora',
    variants: [
      fieldOf('nora', 'Nora qapıdan indicə girir. Gələnə ilk deyilən söz lazımdır.',
        ex('Nora — Hello!', 'Gələn qonağı əvvəl salamlayırlar.', 'Hello! — gələnə ilk söz.', 'Hello!'), 'reply'),
      fieldOf('ali', 'Ali “Bye!” deyir: gedir. Gedənə sağollaşırlar.',
        ex('Ali — Goodbye!', 'Gedən qonağa sağollaşma sözü deyilir.', 'Goodbye! — görüşənədək.', 'Goodbye!'), 'reply'),
      fieldOf('glasses', 'Bu qonaq sənə təşəkkür edir. Təşəkkürə cavab verilir.',
        ex('Ad kartı boş olan qonaq — You’re welcome.', '“Thank you!” sözünə “You’re welcome.” ilə cavab verilir.', 'Thank you! — You’re welcome.', "Thank you! — You're welcome."), 'reply'),
    ],
    review: {
      title: 'Kartları qonaqlara ver', screen: 'R1.kime',
      why: 'Gedənə sağollaşma, üzrə və xoş sözə cavab.',
      hint: 'Qonağa bax: gedir, üzr istəyir, yoxsa xoş söz deyir?',
      prompt: 'Ziyafət bitir. Qonaqlara nə deyəcəyini yenə kartlara yazmısan.\nHər kartı uyğun qonağa ver.',
      people: [{ id: 'glasses', label: 'Ad kartı boş olan qonaq' }, { id: 'ali', label: 'Ali' }, { id: 'nora', label: 'Nora' }],
      guests: { glasses: { art: 'glasses', blankBadge: true, says: 'Nice to meet you!' }, ali: { art: 'curly', door: 'out' }, nora: { art: 'bun', says: 'Sorry!' } },
      chips: ['No problem.', 'Goodbye!', 'You too!'],
      answers: { glasses: 'You too!', ali: 'Goodbye!', nora: 'No problem.' },
      helpPlace: 'ali',
      variants: [
        fieldOf('glasses', 'Bu qonaq xoş söz deyib. Xoş sözə qısa cavab verilir.',
          ex('Ad kartı boş olan qonaq — You too!', '“Nice to meet you!” sözünə “You too!” ilə cavab verilir.', 'You too! — mən də.', 'You too!'), 'reply'),
        fieldOf('ali', 'Ali çantası ilə qapıdan çıxır. Gedənə sağollaşırlar.',
          ex('Ali — Goodbye!', 'Gedən qonağa sağollaşma sözü deyilir.', 'Goodbye! — görüşənədək.', 'Goodbye!'), 'reply'),
        fieldOf('nora', 'Nora üzr istəyir. Üzrə sakit cavab verilir.',
          ex('Nora — No problem.', '“Sorry!” sözünə “No problem.” ilə cavab verilir.', 'Sorry! — No problem.', 'Sorry! — No problem.'), 'reply'),
      ],
    },
  },
  // W1.cavab d8_c09: the old card word for word, now a chat; the two parts give “Bir hissə qaldı”; after a right answer the
  // partner writes the message again with spaces (text, taught words).
  d8_c09: writeOver(lesson8, 'd8_c09', 'W1.cavab', { parts: helpParts, chat: { ...oldCard<WriteTask>(lesson8, 'd8_c09').chat!, reply: "Hi! What's your name?" } },
    { parts: helpParts, chat: { ...oldCard<WriteTask>(lesson8, 'd8_c09').review.chat!, reply: 'Hi! How are you?' } }),
  // R1 “Cavabsız qalan” d8_c08 (old “Söhbəti sırala”): İlora's chat with a new guest after the party — she answered the name
  // question only. The review: Lamir and a new classmate — the classmate left Lamir's question unanswered. No new names.
  d8_c08: {
    type: 'choice', screen: 'R1.cavabsiz', title: 'Cavabsız qalan sual',
    why: 'Yeni qonaq “How are you?” soruşdu, amma {G} ona cavab verməyib.',
    hint: 'Hər suala kim cavab verib, yoxla.',
    prompt: '{G} ziyafətdə tanış olduğu qonaqla yazışır.\nBir sual cavabsız qalıb. Onu tap və toxun.',
    chatPick: { group: 'Yeni qonaq', members: 2, lines: [
      { from: 'other', name: 'Yeni qonaq', text: 'Hi! How are you?' },
      { from: 'other', name: 'Yeni qonaq', text: "What's your name?" },
      { from: 'G', name: '{G}', text: 'Hello! My name is {NE:G}. Nice to meet you!' },
    ] },
    options: ['Hi! How are you?', "What's your name?", 'Hello! My name is {NE:G}. Nice to meet you!'], answer: 'Hi! How are you?',
    fewerDrop: ['Hello! My name is {NE:G}. Nice to meet you!'],
    variants: [
      pick("What's your name?", '{G} adını deyib: bu suala cavab var.', ex('Yeni qonaq — Hi! How are you?', '{G} öz adını yazıb: ad sualına cavab verib. “How are you?” sualına isə cavab yoxdur.', 'How are you? — necəsən? Cavab gözləyir.', 'How are you?'), 'reply'),
      pick('Hello! My name is {NE:G}. Nice to meet you!', '{G:gen} mesajı cavabdır, sual deyil.', ex('Yeni qonaq — Hi! How are you?', '{G:gen} mesajı ad sualına cavabdır. Cavabsız qalan yeni qonağın “How are you?” sualıdır.', 'How are you? — necəsən? Cavab gözləyir.', 'How are you?'), 'reply'),
    ],
    review: {
      title: 'Cavabsız qalan sual', screen: 'R1.cavabsiz',
      why: '{B} “How are you?” soruşdu, amma yeni yoldaş ona cavab verməyib.',
      hint: 'Hər suala kim cavab verib, yoxla.',
      prompt: 'Kursdan sonra {B} yeni yoldaşla yazışır.\nBir sual cavabsız qalıb. Onu tap və toxun.',
      chatPick: { group: 'Yeni yoldaş', members: 2, lines: [
        { from: 'other', name: 'Yeni yoldaş', text: "Hi! What's your name?" },
        { from: 'B', name: '{B}', text: "Hi! I'm {NE:B}. How are you?" },
        { from: 'other', name: 'Yeni yoldaş', text: 'Nice to meet you!' },
      ] },
      options: ["Hi! What's your name?", "Hi! I'm {NE:B}. How are you?", 'Nice to meet you!'], answer: "Hi! I'm {NE:B}. How are you?",
      fewerDrop: ['Nice to meet you!'],
      variants: [
        pick("Hi! What's your name?", '{B} adını deyib: bu suala cavab var.', ex("{B} — Hi! I'm {NE:B}. How are you?", '{B} öz adını yazıb: ad sualına cavab verib. Onun “How are you?” sualına isə yoldaşı cavab verməyib.', 'How are you? — necəsən? Cavab gözləyir.', 'How are you?'), 'reply'),
        pick('Nice to meet you!', 'Bu, sual deyil — xoş sözdür.', ex("{B} — Hi! I'm {NE:B}. How are you?", 'Yoldaşı “Nice to meet you!” yazıb, amma {B:gen} “How are you?” sualına cavab verməyib.', 'How are you? — necəsən? Cavab gözləyir.', 'How are you?'), 'reply'),
      ],
    },
  },
  // S1 “Danış” d8_c12: the party at your home ends, İlora thanks you and leaves; she answers “Bye!” in her own voice. The
  // review: after class you gave her notebook back (the close face both times — no doorway scene).
  d8_c12: speakOver(lesson8, 'd8_c12', 'S1.cavab', {
    prompt: 'Ziyafət sənin evindədir və artıq bitir. {G} qapıdadır, evə gedir.\nOna cavab ver.', channel: 'face', reply: 'Bye!',
    situation: { who: '{G}', parts: byeParts, samples: ["You're welcome. Bye!", "You're welcome. Goodbye!"] },
  }, {
    prompt: 'Dərsdən sonra {G:dat} dəftərini qaytardın. İndi o, evə gedir.\nOna cavab ver.', channel: 'face', reply: 'Goodbye!',
    situation: { who: '{G}', parts: byeParts, samples: ["You're welcome. Goodbye!", "You're welcome. Bye!"] },
  }),
  // Pool d8_p1: İlora writes after class; the review: Lamir in the evening (the pool comes after the lesson: OK is taught).
  d8_p1: {
    type: 'write', ...backTask('Dərsdən sonra {G} sənə yazdı.\nSənin əhvalın: 😊. Cavab yaz, sonra sualı ona qaytar.',
      { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Hi! How are you?' }], reply: '😊' }, ["I'm fine, thanks. And you?", "I'm OK. And you?"]),
    review: backTask('Axşam {B} sənə yazdı.\nSənin əhvalın: 🙂. Cavab yaz, sonra sualı ona qaytar.',
      { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Hello! How are you?' }], reply: '👍' }, ["I'm OK, thanks. And you?", "I'm fine, thanks. And you?"]),
  },
};
