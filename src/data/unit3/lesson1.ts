// Bölmə 3 · Dərs 1 — Haradansan? 1-ci hissə: Where are you from? · I'm from …; 2-ci hissə (lesson1_2): Azerbaijan · Me too.
// Dil klubunun açılışı. Xarici danışanlar adsız “Yeni tanış”dır (from: 'other').
// Spiral: Hello/Hi, Nice to meet you. You too., How are you?, Excuse me, Sorry? Say that again, please., Thank you!
import type { DesignLesson, Variant } from '../designLessonTypes';
import { ex, exact, goal, insteadOf, other, pick } from '../unit1/build';
import { FROM, notices, own, resultTexts, said } from './shared';

const askFrom = goal(['askFrom'], ['Where are you from?']);
const myOrigin = own(FROM, "I'm from Azerbaijan.");
/** “I'm from <city>.” for a fixed city (the task gives the city). */
const fromCity = (city: string) => said(String.raw`^(?:i'?m|i am)\s+from\s+${city.toLowerCase()}\s*[.!]?$`, `I'm from ${city}.`);
/** “I'm Baku” (from is missing) and “I from Baku” (am is missing) — typical Azerbaijani-speaker slips. */
const fromMistakes = (model: string, example: string): Variant[] => [
  { match: { pattern: String.raw`^(?:i'?m|i am)\s+(?!from\b)\p{L}` }, short: 'Haradan olduğunu deyəndə “from” lazımdır.',
    explain: ex(model, 'Azərbaycancada “-dan” şəkilçidir; ingiliscə yerin adından əvvəl ayrıca “from” gəlir.', "I'm from Baku. — haradan; I'm fine. — hal.", example) },
  { match: { pattern: String.raw`^i\s+from\b` }, short: 'I-dan sonra am lazımdır.',
    explain: ex(model, 'Azərbaycancada “-am” şəkilçidir, ingiliscə I-dan sonra ayrıca gəlir.', "I'm from Baku. — düzdür; I from Baku. — olmur.", example) },
];

export const lesson1: DesignLesson = {
  id: 'a1_en_b3_d1', order: 38, unit: 3, number: 1, part: 1, title: 'Haradansan?', section: 'Haradansan',
  notices,
  cards: [
    {
      type: 'intro', id: 'u3d1_c01', badge: 'Haradansan', subtitle: 'Dil klubunun açılışındasan: yeni tanışlar haradan olduğunu soruşur.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Haradan olduğumu soruşanda başa düşürəm.' },
        { icon: 'wave', text: 'Haradan olduğumu deyir və soruşa bilirəm.' },
      ],
    },
    {
      type: 'word', id: 'u3d1_c02', number: 2, scenes: ['mascot/ask'],
      word: 'Where are you from?', pronunciation: '/wɛr ɑr ju frʌm/', reading: 'uer ar yu fram?', az: 'Haradansan?',
      structure: ['Where are you from?'],
      notes: ['Azərbaycancadakı “-dan” ingiliscə sualın sonunda ayrıca söz kimi gəlir: from.'],
      example: 'Hello! Where are you from?', exampleAz: 'Salam! Haradansan?',
    },
    {
      type: 'choice', id: 'u3d1_c03', number: 3, title: 'Dinlə və anla', why: '“where are you from” — haradan.', hint: 'Sualın əvvəlindəki və sonundakı sözə qulaq as.',
      prompt: 'Dil klubunun açılışındasan. Yeni tanış sənə yaxınlaşır.\nO nə soruşur?', audio: 'Hello! Where are you from?',
      options: ['Haradan olduğunu soruşur.', 'Adını soruşur.', 'Halını soruşur.'], answer: 'Haradan olduğunu soruşur.',
      variants: [
        pick('Adını soruşur.', 'Səsdə “name” yoxdur.', ex('Haradan olduğunu soruşur.', 'Səsdə “where” və “from” var — haradan olduğunu soruşur.', "Where are you from? — haradan; What's your name? — ad.", 'Hello! Where are you from?')),
        pick('Halını soruşur.', 'Səsdə “how” yoxdur.', ex('Haradan olduğunu soruşur.', 'Hal “How are you?” ilə soruşulur; burada “where are you from” var.', 'Where are you from? — haradan; How are you? — hal.', 'Hello! Where are you from?')),
      ],
      review: {
        title: 'Dinlə və anla', why: '“where are you from” — haradan.', hint: 'Sualın sonundakı kiçik sözə qulaq as.',
        prompt: 'Kafedə qonşu masadakı yeni tanış səninlə danışır.\nO nə soruşur?', audio: 'Excuse me, where are you from?',
        options: ['Üzr istəyir.', 'Haradan olduğunu soruşur.', 'Telefon nömrəni soruşur.'], answer: 'Haradan olduğunu soruşur.',
        variants: [
          pick('Üzr istəyir.', '“Excuse me” diqqət çəkir, sonra sual gəlir.', ex('Haradan olduğunu soruşur.', '“Excuse me” ilə diqqəti çəkir, sonra haradan olduğunu soruşur.', 'Excuse me — diqqət; Sorry! — üzr.', 'Excuse me, where are you from?')),
          pick('Telefon nömrəni soruşur.', 'Səsdə “phone number” yoxdur.', ex('Haradan olduğunu soruşur.', 'Səsdə “where” və “from” var.', "Where are you from? — haradan; What's your phone number? — nömrə.", 'Excuse me, where are you from?')),
        ],
      },
    },
    {
      type: 'word', id: 'u3d1_c04', number: 4, scenes: ['mascot/point'],
      word: "I'm from [ölkə]", pronunciation: '/aɪm frʌm/', reading: 'aym fram [ölkə]', az: 'Mən [ölkə]-danam',
      structure: ["I'm from + şəhər / ölkə."],
      notes: ['“Bakıdanam” ingiliscə üç hissədir: I’m from Baku.'],
      example: "Where are you from? — I'm from Baku.", exampleAz: 'Haradansan? — Bakıdanam.',
    },
    {
      type: 'write', id: 'u3d1_c05', number: 5, title: 'Mesaj yaz', why: 'I’m from + şəhər — haradan olduğunu dedin.', hint: 'Bölmə 1-dəki “I’m” ilə başla.',
      prompt: 'Sən Bakıdansan.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
      chat: { partner: 'Yeni tanış', from: 'other', lines: [{ from: 'other', text: 'Hi! Where are you from?' }] },
      tiles: ["I'm", 'from', 'Baku', '.', 'is', 'my', 'I'], rule: exact("I'm from Baku."),
      variants: [
        ...fromMistakes("I'm from Baku.", "Where are you from? — I'm from Baku."),
        other("I'm from + şəhər.", ex("I'm from Baku.", 'Haradan olduğunu deyirsən: I’m, from, sonra şəhər.', "I'm from Baku. — haradan; My name is [ad] — ad.", "Where are you from? — I'm from Baku.")),
      ],
      review: {
        title: 'Mesaj yaz', why: 'I’m from + şəhər — haradan olduğunu dedin.', hint: 'Bölmə 1-dəki “I’m” ilə başla.',
        prompt: 'Rol oyunu: sən Tbilisidənsən.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
        chat: { partner: 'Yeni üzv', from: 'other', voice: 'strangerF', lines: [{ from: 'other', voice: 'strangerF', text: 'Where are you from?' }] },
        tiles: ['Tbilisi', 'from', "I'm", '.', 'at', 'you', 'is'], rule: exact("I'm from Tbilisi."),
        variants: [
          ...fromMistakes("I'm from Tbilisi.", "Where are you from? — I'm from Tbilisi."),
          other("I'm from + şəhər.", ex("I'm from Tbilisi.", 'Haradan olduğunu deyirsən: I’m, from, sonra şəhər.', "I'm from Tbilisi. — haradan; My name is [ad] — ad.", "Where are you from? — I'm from Tbilisi.")),
        ],
      },
    },
    {
      type: 'voice', id: 'u3d1_c14', number: 6, title: 'Səslə cavab', why: 'I’m from + şəhər — haradan olduğunu dedin.', hint: 'Şəhərin adından əvvəl “-dan” sözü ayrıca gəlir.',
      prompt: 'Rol oyunu: dil klubunda yeni tanış səninlə danışır, sən Londondansan.\nCavab ver.', audio: 'Hi! Where are you from?', reply: 'Nice to meet you!',
      rule: fromCity('London'),
      variants: [
        ...fromMistakes("I'm from London.", "Where are you from? — I'm from London."),
        other("I'm from + şəhər.", ex("I'm from London.", 'Sual haradan olduğunu soruşur — I’m from və şəhərin adı.', "I'm from London. — haradan; My name is [ad] — ad.", "Where are you from? — I'm from London.")),
      ],
      review: {
        title: 'Səslə cavab', why: 'I’m from + şəhər — haradan olduğunu dedin.', hint: 'Cavabı “mən” sözü ilə başla, şəhərdən əvvəl “-dan” sözünü unutma.',
        prompt: 'Rol oyunu: kursun ilk günüdür, müəllim hər kəsdən soruşur, sən Parisdənsən.\nCavab ver.', audio: 'Hello! Where are you from?', reply: 'Thank you!',
        rule: fromCity('Paris'),
        variants: [
          ...fromMistakes("I'm from Paris.", "Where are you from? — I'm from Paris."),
          other("I'm from + şəhər.", ex("I'm from Paris.", 'Sual haradan olduğunu soruşur — I’m from və şəhərin adı.', "I'm from Paris. — haradan; I'm fine. — hal.", "Where are you from? — I'm from Paris.")),
        ],
      },
    },
    {
      type: 'match', id: 'u3d1_c15', number: 7, title: 'Kim nə dedi?', why: 'Hər cümlənin mənasını tapdın.', hint: 'Əvvəl ən əmin olduğun cümləni yerinə qoy.',
      prompt: 'Dil klubunda tanışlıq.\nHər cümləyə mənasını qoş.',
      rows: [{ en: 'Where are you from?', az: 'Haradansan?', from: 'other' }, { en: "I'm from Baku.", az: 'Bakıdanam.', from: 'other', voice: 'strangerF' }, { en: "What's your name?", az: 'Adın nədir?', from: 'other', voice: 'strangerM' }],
      extra: ['Necəsən?'],
      variants: [other('Bir cümlənin mənası yerində deyil.', ex("Where are you from? — Haradansan?; I'm from Baku. — Bakıdanam.; What's your name? — Adın nədir?", 'Sualda where və from var — haradan; cavabda I’m from və şəhər.', "Where are you from? — haradan; What's your name? — ad.", "Where are you from? — I'm from Baku."))],
      review: {
        title: 'Kim nə dedi?', why: 'Hər cümlənin mənasını tapdın.', hint: 'Əvvəl ən əmin olduğun cümləni yerinə qoy.',
        prompt: 'Hostelin mətbəxində tanışlıq.\nHər cümləyə mənasını qoş.',
        rows: [{ en: "I'm from Istanbul.", az: 'İstanbuldanam.', from: 'other' }, { en: 'Hi! Where are you from?', az: 'Salam! Haradansan?', from: 'other', voice: 'strangerF' }, { en: 'How are you?', az: 'Necəsən?', from: 'other', voice: 'strangerM' }],
        extra: ['Adın nədir?'],
        variants: [other('Bir cümlənin mənası yerində deyil.', ex("I'm from Istanbul. — İstanbuldanam.; Hi! Where are you from? — Salam! Haradansan?; How are you? — Necəsən?", 'Sualda where və from var — haradan; cavabda I’m from və şəhər.', 'Where are you from? — haradan; How are you? — hal.', "Where are you from? — I'm from Istanbul."))],
      },
    },
    {
      type: 'write', id: 'u3d1_c16', number: 8, title: 'Dialoqu tamamla', why: 'Haradan olduğunu soruşdun.', hint: 'Bu dərsin ilk kartındakı sualı xatırla.',
      prompt: 'Dil klubunun çatında yeni tanış yazır.\nHaradan olduğunu soruş.', placeholder: 'Sualın',
      chat: { partner: 'Yeni tanış', from: 'other', lines: [{ from: 'other', text: "Hi! I'm Anna." }], reply: "I'm from Berlin." },
      rule: askFrom,
      variants: [
        insteadOf('askName', 'Adını artıq yazıb — haradan olduğunu soruş.', ex('Where are you from?', 'Ad artıq bəllidir, haradan olduğu lazımdır.', "Where are you from? — haradan; What's your name? — ad.", 'Hi! Where are you from?')),
        other('Where are you from?', ex('Where are you from?', 'Haradan olduğunu soruşursan: Where are you from?', 'Where are you from? — haradan; How are you? — hal.', 'Hi! Where are you from?')),
      ],
      review: {
        title: 'Dialoqu tamamla', why: 'Haradan olduğunu soruşdun.', hint: 'Bu dərsin ilk kartındakı sualı xatırla.',
        prompt: 'Kursun qrup çatına yeni üzv qoşuldu və yazır.\nHaradan olduğunu soruş.', placeholder: 'Sualın',
        chat: { partner: 'Yeni üzv', from: 'other', lines: [{ from: 'other', text: 'Hello! My name is Ivan.', voice: 'strangerM' }], reply: "I'm from Baku.", voice: 'strangerM' },
        rule: askFrom,
        variants: [
          insteadOf('askName', 'Adını artıq yazıb — haradan olduğunu soruş.', ex('Where are you from?', 'Ad artıq bəllidir, haradan olduğu lazımdır.', "Where are you from? — haradan; What's your name? — ad.", 'Hello! Where are you from?')),
          other('Where are you from?', ex('Where are you from?', 'Haradan olduğunu soruşursan: Where are you from?', 'Where are you from? — haradan; How are you? — hal.', 'Hello! Where are you from?')),
        ],
      },
    },
  ],
  result: {
    done: ['Dərs 1 · 1-ci hissə tamamlandı', 'Artıq haradan olduğunu soruşur və deyə bilirsən.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Haradan olduğunu soruşanda başa düşmək', tasks: ['u3d1_c03', 'u3d1_c15'] },
      { group: 'Yazı', text: 'Haradan olduğunu yazmaq və soruşmaq', tasks: ['u3d1_c05', 'u3d1_c16'] },
      { group: 'Danışıq', text: 'Haradan olduğunu demək', tasks: ['u3d1_c14'] },
    ],
    closing: 'Növbəti hissə — Azərbaycan və “mən də”.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: 'Where are you from?', translation: 'Haradansan?', example: 'Hello! Where are you from?', exampleAz: 'Salam! Haradansan?', usageNote: 'from — “-dan”, sualın sonunda gəlir.', pronunciation: '/wɛr ɑr ju frʌm/', teachCard: 'u3d1_c02' },
    { word: "I'm from [ölkə]", translation: 'Mən [ölkə]-danam', example: "Where are you from? — I'm from Baku.", exampleAz: 'Haradansan? — Bakıdanam.', usageNote: "I'm from + şəhər / ölkə.", pronunciation: '/aɪm frʌm/', teachCard: 'u3d1_c04' },
  ],
};

// Dərs 1 · 2-ci hissə (26 Nov 2026: the lesson was split, nothing removed): Azerbaijan · Me too.
export const lesson1_2: DesignLesson = {
  id: 'a1_en_b3_d1_2', order: 39, unit: 3, number: 1, part: 2, title: 'Haradansan?', section: 'Haradansan',
  notices,
  cards: [
    {
      type: 'intro', id: 'u3d1_c20', badge: 'Haradansan', subtitle: 'Dil klubunda söhbət davam edir: Azərbaycandan olduğunu deyir, eyni yerdən olanda “mən də” deyirsən.', start: 'Dərsə başla',
      goals: [
        { icon: 'wave', text: 'Azərbaycandan olduğumu deyə bilirəm.' },
        { icon: 'bye', text: '“Mən də” deyə bilirəm.' },
        { icon: 'chat', text: 'Yeni tanışdan haradan olduğunu soruşa bilirəm.' },
      ],
    },
    {
      type: 'word', id: 'u3d1_c06', number: 6, scenes: ['u3/word-azerbaijan'],
      word: 'Azerbaijan', pronunciation: '/ˌæzərbaɪˈdʒɑn/', reading: 'əzərbaycan', az: 'Azərbaycan',
      notes: ['Ölkənin adı böyük hərflə yazılır; vurğu sondadır.'],
      example: "I'm from Azerbaijan.", exampleAz: 'Azərbaycandanam.',
    },
    {
      type: 'voice', id: 'u3d1_c07', number: 7, title: 'Səslə cavab', why: 'Haradan olduğunu dedin.', hint: 'Azərbaycancadakı “-dan” ingiliscə yerin adından əvvəl ayrıca gəlir.',
      prompt: 'Klubun qeydiyyat masasında işçi soruşur.\nHaradan olduğunu de.', audio: 'Hello! Where are you from?', reply: 'Thank you!',
      rule: myOrigin,
      variants: [
        ...fromMistakes("I'm from Azerbaijan.", "Where are you from? — I'm from Azerbaijan."),
        other("I'm from + ölkə və ya şəhər.", ex("I'm from Azerbaijan.", 'Sual haradan olduğunu soruşur — I’m from və yerin adı.', "I'm from Azerbaijan. — haradan; My name is [ad] — ad.", "Where are you from? — I'm from Baku.")),
      ],
      review: {
        title: 'Səslə cavab', why: 'Haradan olduğunu dedin.', hint: 'Cavabı “mən” sözü ilə başla, yerin adından əvvəl “-dan” sözünü unutma.',
        prompt: 'Taksidə sürücü səninlə söhbət edir.\nHaradan olduğunu de.', audio: 'Where are you from?', reply: 'Thanks!',
        rule: myOrigin,
        variants: [
          ...fromMistakes("I'm from Azerbaijan.", "Where are you from? — I'm from Azerbaijan."),
          other("I'm from + ölkə və ya şəhər.", ex("I'm from Azerbaijan.", 'Sual haradan olduğunu soruşur — I’m from və yerin adı.', "I'm from Azerbaijan. — haradan; I'm fine. — hal.", "Where are you from? — I'm from Baku.")),
        ],
      },
    },
    {
      type: 'choice', id: 'u3d1_c08', number: 8, title: 'Sözü tamamla', why: 'from — “-dan”: I’m from Baku.', hint: 'Azərbaycancada bu, şəhərin sonuna şəkilçi kimi qoşulur.',
      prompt: 'Klubda qız yeni tanışa haradan olduğunu deyir.\nHansı söz çatmır?', gap: { speaker: 'other', voice: 'strangerF', before: "I'm", after: 'Baku.' },
      options: ['from', 'at', 'is'], answer: 'from',
      variants: [
        pick('at', '“at” e-poçtda @ deməkdir.', ex('from', 'Haradan olduğunu deyəndə “from” gəlir.', "I'm from Baku. — haradan; at — @ (e-poçtda).", "I'm from Baku.")),
        pick('is', 'I’m-dan sonra “is” gəlmir.', ex('from', 'I’m artıq “mən [ad]-am” deməkdir; haradan — from.', "I'm from Baku. — düzdür; I'm is Baku. — olmur.", "I'm from Baku.")),
      ],
      review: {
        title: 'Sözü tamamla', why: 'from — “-dan”: I’m from Baku.', hint: 'Azərbaycancada bu, şəhərin sonuna şəkilçi kimi qoşulur.',
        prompt: 'Kafedə oğlan yeni tanışa haradan olduğunu deyir.\nHansı söz çatmır?', gap: { speaker: 'other', voice: 'strangerM', before: "I'm", after: 'Baku.' },
        options: ['is', 'from', 'my'], answer: 'from',
        variants: [
          pick('is', 'I’m-dan sonra “is” gəlmir.', ex('from', 'I’m artıq “mən [ad]-am” deməkdir; haradan — from.', "I'm from Baku. — düzdür; I'm is Baku. — olmur.", "I'm from Baku.")),
          pick('my', '“my” — mənim; burada haradan olduğunu deyir.', ex('from', 'Haradan olduğunu deyəndə “from” gəlir.', "I'm from Baku. — haradan; My name is [ad] — ad.", "I'm from Baku.")),
        ],
      },
    },
    {
      type: 'word', id: 'u3d1_c09', number: 9, scenes: ['mascot/happy'],
      word: 'Me too.', pronunciation: '/mi tu/', reading: 'mi tu', az: 'Mən də.',
      notes: ['Qarşındakı ilə eyni olanda deyilir; “You too” isə “sənə də”dir.'],
      example: "I'm from Baku. — Me too!", exampleAz: 'Bakıdanam. — Mən də!',
    },
    {
      type: 'match', mode: 'reply', id: 'u3d1_c10', number: 10, title: 'Cavab cütü', why: 'Hər cümləyə uyğun cavabı tapdın.',
      prompt: 'Dil klubunda söhbət.\nHər cümləyə uyğun cavabı qoş.',
      rows: [{ en: 'Where are you from?', az: "I'm from Paris.", from: 'other' }, { en: "I'm from Baku.", az: 'Me too!', from: 'other', voice: 'strangerF' }, { en: 'Nice to meet you.', az: 'You too.', from: 'other', voice: 'strangerM' }],
      extra: ["I'm fine, thanks."],
      variants: [other('Bir cavab yerində deyil.', ex("Where are you from? → I'm from Paris.; I'm from Baku. → Me too!; Nice to meet you. → You too.", 'Sual, eyni yer və tanışlıq fərqli cavab istəyir.', 'Me too! — mən də; You too. — sənə də.', "I'm from Baku. — Me too!"))],
      review: {
        title: 'Cavab cütü', why: 'Hər cümləyə uyğun cavabı tapdın.',
        prompt: 'Hostelin mətbəxində söhbət.\nHər cümləyə uyğun cavabı qoş.',
        rows: [{ en: "Hi! I'm from Azerbaijan.", az: 'Me too!', from: 'other' }, { en: 'How are you?', az: "I'm fine, thanks.", from: 'other', voice: 'strangerF' }, { en: 'Where are you from?', az: "I'm from Tbilisi.", from: 'other', voice: 'strangerM' }],
        extra: ['You too.'],
        variants: [other('Bir cavab yerində deyil.', ex("Hi! I'm from Azerbaijan. → Me too!; How are you? → I'm fine, thanks.; Where are you from? → I'm from Tbilisi.", 'Eyni yer, hal və sual fərqli cavab istəyir.', "Me too! — mən də; I'm fine, thanks. — hal.", "I'm from Azerbaijan. — Me too!"))],
      },
    },
    {
      type: 'write', id: 'u3d1_c11', number: 11, title: 'Dialoqu tamamla', why: 'Me too — sən də oradansan.', hint: 'Sən də eyni şəhərdənsən — “mən də” necə deyilir?',
      prompt: 'Klubda yeni tanış haradan olduğunu yazdı. Sən də Bakıdansan.\nQısa cavab yaz.', placeholder: 'Cavabın',
      chat: { partner: 'Yeni tanış', from: 'other', lines: [{ from: 'other', text: "Hi! I'm from Baku." }] },
      rule: exact('Me too!', 'Me too.', "Me too! I'm from Baku.", "Me too. I'm from Baku."),
      variants: [
        { match: { words: ['You too'] }, short: '“You too” — sənə də; burada “mən də” lazımdır.', explain: ex('Me too!', 'O, Bakıdan olduğunu dedi; sən də — “mən də”.', 'Me too! — mən də; You too. — sənə də.', "I'm from Baku. — Me too!") },
        other('Me too!', ex('Me too!', 'Burada qısa cavab istənir: sən də Bakıdansan.', "Me too! — qısa cavab; I'm from Baku. — tam cümlə.", "I'm from Baku. — Me too!")),
      ],
      review: {
        title: 'Dialoqu tamamla', why: 'Me too — sən də oradansan.', hint: 'Sən də eyni şəhərdənsən — “mən də” necə deyilir?',
        prompt: 'Klubun yeni üzvü haradan olduğunu yazdı. Sən də Bakıdansan.\nQısa cavab yaz.', placeholder: 'Cavabın',
        chat: { partner: 'Yeni üzv', from: 'other', voice: 'strangerF', lines: [{ from: 'other', voice: 'strangerF', text: "I'm from Baku." }] },
        rule: exact('Me too!', 'Me too.', "Me too! I'm from Baku.", "Me too. I'm from Baku."),
        variants: [
          { match: { words: ['You too'] }, short: '“You too” — sənə də; burada “mən də” lazımdır.', explain: ex('Me too!', 'O, Bakıdan olduğunu dedi; sən də — “mən də”.', 'Me too! — mən də; You too. — sənə də.', "I'm from Baku. — Me too!") },
          other('Me too!', ex('Me too!', 'Burada qısa cavab istənir: sən də Bakıdansan.', "Me too! — qısa cavab; I'm from Baku. — tam cümlə.", "I'm from Baku. — Me too!")),
        ],
      },
    },
    {
      type: 'voice', id: 'u3d1_c12', number: 12, title: 'Haradan olduğunu soruş', why: 'Haradan olduğunu soruşdun.', hint: '1-ci hissənin ilk sualını xatırla.',
      prompt: 'Klubda yeni tanışla salamlaşdın, adını da bilirsən.\nHaradan olduğunu soruş.', reply: "I'm from London.",
      rule: askFrom,
      variants: [
        insteadOf('askName', 'Adını artıq bilirsən — haradan olduğunu soruş.', ex('Where are you from?', 'Ad yox, haradan olduğu lazımdır.', "Where are you from? — haradan; What's your name? — ad.", 'Hello! Where are you from?')),
        other('Where are you from?', ex('Where are you from?', 'Haradan olduğunu soruşursan: Where are you from?', 'Where are you from? — haradan; How are you? — hal.', 'Hi! Where are you from?')),
      ],
      review: {
        title: 'Haradan olduğunu soruş', why: 'Haradan olduğunu soruşdun.', hint: '1-ci hissənin ilk sualını xatırla.',
        prompt: 'Hostelin mətbəxində yeni tanışla çay içirsən.\nHaradan olduğunu soruş.', reply: "I'm from Istanbul.",
        rule: askFrom,
        variants: [
          insteadOf('askFeeling', 'Hal yox, haradan olduğunu soruş.', ex('Where are you from?', 'Hal yox, haradan olduğu lazımdır.', 'Where are you from? — haradan; How are you? — hal.', 'Hi! Where are you from?')),
          other('Where are you from?', ex('Where are you from?', 'Haradan olduğunu soruşursan: Where are you from?', "Where are you from? — haradan; What's your name? — ad.", 'Hi! Where are you from?')),
        ],
      },
    },
    {
      // “Söhbəti tamamla” (20 Nov 2026): turns are ready, one word is missing. Each section keeps both kinds.
      type: 'choice', id: 'u3d1_c13', number: 13, title: 'Söhbəti tamamla', why: 'Eyni şəhərdən olduğunu “Me too!” ilə dedin.', hint: 'O da Bakıdandır — “mən də” necə deyilir?',
      prompt: 'Dil klubu.\nSöhbətdə bir söz əskikdir. Düzgün sözü seç.',
      dialog: [{ from: 'other', text: 'Hi! Where are you from?' }, { from: 'other', voice: 'strangerM', text: "I'm from Baku. And you?" }],
      gap: { speaker: 'other', before: 'Me', after: '!' }, options: ['too', 'from', 'you'], answer: 'too',
      variants: [
        pick('from', '“from” ölkə və ya şəhərdən əvvəl gəlir.', ex('too', '“Mən də” ingiliscə “Me too” olur.', "Me too! — mən də; I'm from Baku. — Bakıdanam.", 'Me too!')),
        pick('you', '“you” sənin haqqındadır, “mən də” demir.', ex('too', '“Mən də” ingiliscə “Me too” olur.', 'Me too! — mən də; And you? — bəs sən?', 'Me too!')),
      ],
      review: {
        title: 'Söhbəti tamamla', why: 'Eşitmədiyin şeyi təkrar istədin.', hint: 'Eşitmədin — bir də deməsini xahiş et.',
        prompt: 'Qatarda söhbət.\nSöhbətdə bir söz əskikdir. Düzgün sözü seç.',
        dialog: [{ from: 'other', text: 'Excuse me, where are you from?' }, { from: 'other', voice: 'strangerM', text: "I'm from Baku." }],
        gap: { speaker: 'other', before: 'Sorry? Say that', after: ', please.' }, options: ['again', 'Baku', 'too'], answer: 'again',
        variants: [
          pick('Baku', '“Baku” şəhər adıdır, burada eşitmədin.', ex('again', 'Eşitməyəndə “Say that again” deyirsən.', 'Say that again, please. — bir də; Baku — şəhər.', 'Sorry? Say that again, please.')),
          pick('too', '“too” “mən də” deməkdir, təkrar istəmir.', ex('again', 'Eşitməyəndə “Say that again” deyirsən.', 'Say that again, please. — bir də; Me too! — mən də.', 'Sorry? Say that again, please.')),
        ],
      },
    },
  ],
  result: {
    done: ['Dərs 1 · 2-ci hissə tamamlandı', 'Artıq haradan olduğunu deyir, soruşur və “mən də” deyə bilirsən.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Haradan olduğunu və “mən də” deyəndə başa düşmək', tasks: ['u3d1_c08', 'u3d1_c10', 'u3d1_c13'] },
      { group: 'Yazı', text: '“Mən də” yazmaq', tasks: ['u3d1_c11'] },
      { group: 'Danışıq', text: 'Haradan olduğunu demək və soruşmaq', tasks: ['u3d1_c07', 'u3d1_c12'] },
    ],
    closing: 'Növbəti dərs — ölkələr: Türkiyə, Gürcüstan, Rusiya, İran.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: 'Azerbaijan', translation: 'Azərbaycan', example: "I'm from Azerbaijan.", exampleAz: 'Azərbaycandanam.', usageNote: 'Ölkə adı, böyük hərflə.', pronunciation: '/ˌæzərbaɪˈdʒɑn/', teachCard: 'u3d1_c06' },
    { word: 'Me too.', translation: 'Mən də.', example: "I'm from Baku. — Me too!", exampleAz: 'Bakıdanam. — Mən də!', usageNote: 'Eyni olanda: mən də.', pronunciation: '/mi tu/', teachCard: 'u3d1_c09' },
  ],
};
