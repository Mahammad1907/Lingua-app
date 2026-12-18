// Bölmə 2 · Dərs 6 — E-poçt. 26 Nov 2026: two parts (a lesson part is 8–12 screens, nothing removed).
// 1-ci hissə: email · What's your email? · dot (com və mail tanıma üçün dot kartının nümunəsindədir). 2-ci hissə: at və tam ünvan.
// Ofisdə yeni iş yoldaşı. Spiral: hərf-hərf (Dərs 4), double, Is that right? / Yes, that's right. (Dərs 2), first/last name (Dərs 5).
import type { DesignLesson } from '../designLessonTypes';
import type { Variant } from '../designLessonTypes';
import { ex, exact, goal, other, pick } from '../unit1/build';
import { EMAIL, EMAIL_SAID, NAME, notices, own, resultTexts, said } from './shared';

const askEmail = goal(['askEmail'], ["What's your email?"]);
const MY = "It's N-A-D-I-A at mail dot com.";
/** The address written as words instead of @ and “.”. */
const asWords = (address: string, words: string): Variant => ({
  match: { words: [words] }, short: 'Sözlər yox, işarələr yaz: @ və nöqtə.',
  explain: ex(address, '“at” @ ilə, “dot” nöqtə ilə yazılır.', 'at — @; dot — nöqtə.', MY),
});

export const lesson6: DesignLesson = {
  id: 'a1_en_b2_d6', order: 30, unit: 2, number: 6, part: 1, title: 'E-poçt', section: 'Şəxsi məlumat',
  notices,
  cards: [
    {
      type: 'intro', id: 'u2d6_c01', badge: 'Şəxsi məlumat', subtitle: 'Ofisdə ilk günündür: e-poçt ünvanları mübadiləsi.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'E-poçtu soruşa bilirəm.' },
        { icon: 'wave', text: 'Ünvanda nöqtəni “dot” kimi tanıyıram.' },
      ],
    },
    {
      type: 'word', id: 'u2d6_c02', number: 2, scenes: ['u2/word-email'],
      word: 'email', pronunciation: '/ˈimeɪl/', reading: 'imeyl', az: 'e-poçt',
      notes: ['Həm ünvan, həm məktub üçün deyilir.'],
      example: 'Email, please.', exampleAz: 'E-poçt, zəhmət olmasa.',
    },
    {
      type: 'choice', id: 'u2d6_c03', number: 3, title: 'Dinlə və anla', why: '“email” — e-poçt.', hint: 'Səsdəki yeni sözə qulaq as.',
      prompt: 'Ofisdə ilk günündür. İş yoldaşı sənə forma verib deyir.\nO nə istəyir?', audio: 'Email, please.',
      options: ['E-poçt ünvanını istəyir.', 'Telefon nömrəni istəyir.', 'Adını hərf-hərf istəyir.'], answer: 'E-poçt ünvanını istəyir.',
      variants: [
        pick('Telefon nömrəni istəyir.', 'Səsdə “phone number” yoxdur.', ex('E-poçt ünvanını istəyir.', 'Səsdə “email” deyilir, “phone number” yox.', 'Email, please. — e-poçt; Phone number, please. — nömrə.', 'Email, please.')),
        pick('Adını hərf-hərf istəyir.', 'Səsdə “spell” yoxdur.', ex('E-poçt ünvanını istəyir.', 'Səsdə “email” deyilir, “spell” yox.', 'Email, please. — e-poçt; Can you spell it, please? — hərf-hərf.', 'Email, please.')),
      ],
      review: {
        title: 'Dinlə və anla', why: 'Nömrə və e-poçt istəyir.', hint: 'Səsdə iki şey istənilir — ikisini də tut.',
        prompt: 'Otel resepsiyasında qeydiyyatdasan. Resepsiyaçı deyir.\nO nə istəyir?', audio: 'Phone number and email, please.',
        options: ['Yalnız adını istəyir.', 'Nömrəni və e-poçtunu istəyir.', 'Soyadını soruşur.'], answer: 'Nömrəni və e-poçtunu istəyir.',
        variants: [
          pick('Yalnız adını istəyir.', 'Səsdə “name” yoxdur.', ex('Nömrəni və e-poçtunu istəyir.', 'Səsdə “phone number” və “email” deyilir.', 'Phone number — nömrə; email — e-poçt.', 'Phone number and email, please.')),
          pick('Soyadını soruşur.', 'Səsdə “last name” yoxdur.', ex('Nömrəni və e-poçtunu istəyir.', 'Səsdə “phone number” və “email” deyilir.', 'Phone number — nömrə; last name — soyad.', 'Phone number and email, please.')),
        ],
      },
    },
    {
      type: 'word', id: 'u2d6_c04', number: 4, scenes: ['u2/word-whats-email'],
      word: "What's your email?", pronunciation: '/wʌts jʊr ˈimeɪl/', reading: 'uats yor imeyl?', az: 'E-poçtun nədir?',
      example: "Hi! What's your email?", exampleAz: 'Salam! E-poçtun nədir?',
    },
    {
      type: 'choice', id: 'u2d6_c16', number: 5, title: 'Sözü tamamla', why: 'E-poçtu soruşur: email.', hint: 'Sözün mənasını kartdan xatırla.',
      prompt: 'Ofisdə yeni iş yoldaşı sənə nəsə soruşur.\nQulaq as: hansı söz çatmır?', gap: { voice: 'strangerM', before: "Hi! What's your", after: '?' },
      options: ['name', 'email', 'phone'], answer: 'email',
      variants: [
        pick('name', '“name” — ad; o, e-poçtu soruşur.', ex('email', 'E-poçt soruşulanda “email” deyilir.', "What's your email? — e-poçt; What's your name? — ad.", "Hi! What's your email?")),
        pick('phone', '“What’s your phone?” deyilmir; nömrə “phone number”dir.', ex('email', 'O, e-poçtu soruşur, telefonu yox.', "What's your email? — e-poçt; What's your phone number? — nömrə.", "Hi! What's your email?")),
      ],
      review: {
        title: 'Sözü tamamla', why: 'E-poçtu soruşur: email.', hint: 'Sözün mənasını kartdan xatırla.',
        prompt: 'Kursda müəllim siyahı üçün sənə nəsə soruşur.\nQulaq as: hansı söz çatmır?', gap: { voice: 'strangerF', before: "What's your", after: ', please?' },
        options: ['phone', 'last', 'email'], answer: 'email',
        variants: [
          pick('phone', '“What’s your phone?” deyilmir; nömrə “phone number”dir.', ex('email', 'Müəllim e-poçtu soruşur.', "What's your email? — e-poçt; What's your phone number? — nömrə.", "What's your email?")),
          pick('last', '“last” soyad sözündədir: last name.', ex('email', 'Müəllim e-poçtu soruşur, soyadı yox.', "What's your email? — e-poçt; What's your last name? — soyad.", "What's your email?")),
        ],
      },
    },
    {
      type: 'write', id: 'u2d6_c05', number: 5, title: 'Sualı qur', why: 'E-poçtunu soruşdun.', hint: 'Telefon yox, e-poçt soruşursan.',
      prompt: 'Yeni iş yoldaşına yazırsan.\nSözlərdən e-poçtunu soruşan sual qur.', placeholder: 'Sözlərə toxun',
      chat: { partner: 'Yeni iş yoldaşı', from: 'other', voice: 'strangerM', lines: [{ from: 'other', voice: 'strangerM', text: 'Hi! Nice to meet you!' }] },
      tiles: ["What's", 'email', 'your', 'phone', 'my', 'is', '?'], rule: exact("What's your email?"),
      variants: [other("What's your email?", ex("What's your email?", 'Burada e-poçt soruşulur, telefon yox.', "What's your email? — e-poçt; What's your phone number? — nömrə.", "Hi! What's your email?"))],
      review: {
        title: 'Sualı qur', why: 'E-poçtunu soruşdun.', hint: 'Telefon yox, e-poçt soruşursan.',
        prompt: 'Kurs yoldaşının e-poçtunu soruş.\nSözlərdən sual qur.', placeholder: 'Sözlərə toxun',
        chat: { partner: 'Kurs yoldaşı', from: 'other', voice: 'strangerF', lines: [{ from: 'other', voice: 'strangerF', text: 'Hello!' }] },
        tiles: ['email', "What's", 'number', 'your', 'name', '?'], rule: exact("What's your email?"),
        variants: [other("What's your email?", ex("What's your email?", 'Burada e-poçt soruşulur.', "What's your email? — e-poçt; What's your name? — ad.", "What's your email?"))],
      },
    },
    {
      type: 'word', id: 'u2d6_c06', number: 6, scenes: ['u2/word-dot'],
      word: 'dot', pronunciation: '/dɑt/', reading: 'dat', az: 'nöqtə (.)',
      notes: ['E-poçtda nöqtə “dot” deyilir; com ünvanın sonudur.'],
      example: 'mail dot com', exampleAz: 'mail.com',
    },
    {
      type: 'write', id: 'u2d6_c14', number: 8, title: 'Dinlə və yaz', why: 'mail dot com — mail.com: dot nöqtədir.', hint: 'Nöqtəni sözlə yox, işarə ilə yaz; ünvanda boşluq olmur.',
      prompt: 'Ünvanın sonunu yaz.', audio: "It's mail dot com.", placeholder: 'Ünvanın sonu',
      rule: said(String.raw`^mail\s*\.\s*com\.?$`, 'mail.com'),
      variants: [{ match: { words: ['mail dot com'] }, short: 'Söz yox, nöqtə işarəsi yaz.', explain: ex('mail.com', '“dot” nöqtə ilə yazılır.', 'dot — nöqtə; mail.com — yazılış.', 'mail dot com') }, other('Ünvanı yoxla.', ex('mail.com', 'Səsdə mail, dot, com deyilir: dot — nöqtə.', 'dot — nöqtə; mail.com — yazılış.', 'mail dot com'))],
      review: {
        title: 'Dinlə və yaz', why: 'email dot com — email.com.', hint: 'Sözü bir yerdə yaz; nöqtəni işarə ilə yaz.',
        prompt: 'Saytın ünvanını yaz.', audio: "It's email dot com.", placeholder: 'Saytın ünvanı',
        rule: said(String.raw`^email\s*\.\s*com\.?$`, 'email.com'),
        variants: [{ match: { words: ['email dot com'] }, short: 'Söz yox, nöqtə işarəsi yaz.', explain: ex('email.com', '“dot” nöqtə ilə yazılır.', 'dot — nöqtə; email.com — yazılış.', 'mail dot com') }, other('Ünvanı yoxla.', ex('email.com', 'Səsdə email, dot, com deyilir: dot — nöqtə.', 'dot — nöqtə; email.com — yazılış.', "It's email dot com."))],
      },
    },
    {
      type: 'voice', id: 'u2d6_c15', number: 9, title: 'Əlaqəni soruş', why: 'E-poçtunu soruşdun.', hint: 'Mesaj yazmaq üçün nə lazımdır — kartdakı sualı xatırla.',
      prompt: 'Ofisdə yeni iş yoldaşı ilə tanış oldun. Sonra onunla əlaqə saxlamaq istəyirsən, amma bunun üçün lazım olan məlumatı bilmirsən.\nOnunla danış.',
      rule: askEmail,
      variants: [other("What's your email?", ex("What's your email?", 'E-poçt “email” sözü ilə soruşulur.', "What's your email? — e-poçt; What's your phone number? — nömrə.", "Hi! What's your email?"))],
      review: {
        title: 'Əlaqəni soruş', why: 'E-poçtunu soruşdun.', hint: 'Mesaj yazmaq üçün nə lazımdır — kartdakı sualı xatırla.',
        prompt: 'Kursda yeni yoldaşla danışırsan. Sonra onunla əlaqə saxlamaq istəyirsən, amma bunun üçün lazım olan məlumatı bilmirsən.\nOnunla danış.',
        rule: askEmail,
        variants: [other("What's your email?", ex("What's your email?", 'E-poçt “email” sözü ilə soruşulur.', "What's your email? — e-poçt; What's your name? — ad.", "What's your email?"))],
      },
    },
  ],
  result: {
    done: ['Dərs 6 · 1-ci hissə tamamlandı', 'Artıq e-poçtu soruşur və ünvanda nöqtəni tanıyırsan.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'E-poçt sözlərini eşidib anlamaq', tasks: ['u2d6_c03', 'u2d6_c16'] },
      { group: 'Yazı', text: 'E-poçtu soruşmaq, ünvanın sonunu yazmaq', tasks: ['u2d6_c05', 'u2d6_c14'] },
      { group: 'Danışıq', text: 'E-poçtu soruşmaq', tasks: ['u2d6_c15'] },
    ],
    closing: 'Növbəti hissə — @ işarəsi: at və tam ünvan.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: 'email', translation: 'e-poçt', example: 'Email, please.', exampleAz: 'E-poçt, zəhmət olmasa.', usageNote: 'Ünvan və ya məktub.', pronunciation: '/ˈimeɪl/', teachCard: 'u2d6_c02' },
    { word: "What's your email?", translation: 'E-poçtun nədir?', example: "Hi! What's your email?", exampleAz: 'Salam! E-poçtun nədir?', usageNote: 'E-poçt soruşmaq.', pronunciation: '/wʌts jʊr ˈimeɪl/', teachCard: 'u2d6_c04' },
    { word: 'dot', translation: 'nöqtə (.)', example: 'mail dot com', exampleAz: 'mail.com', usageNote: 'Ünvanda nöqtə.', pronunciation: '/dɑt/', teachCard: 'u2d6_c06' },
  ],
};

export const lesson6Part2: DesignLesson = {
  id: 'a1_en_b2_d6_2', order: 31, unit: 2, number: 6, part: 2, title: 'E-poçt ünvanı', section: 'Şəxsi məlumat',
  notices,
  cards: [
    {
      type: 'intro', id: 'u2d6_2_c01', badge: 'Şəxsi məlumat', subtitle: 'Ofisdə tam ünvan: @ işarəsi və nöqtə.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Eşitdiyim e-poçt ünvanını yaza bilirəm.' },
        { icon: 'wave', text: 'E-poçtumu deyə və formaya yaza bilirəm.' },
      ],
    },
    {
      type: 'match', id: 'u2d6_c07', number: 7, title: 'Kim nə dedi?', why: 'Hər sözün mənasını tapdın.', hint: 'Əvvəl ən əmin olduğun sözü yerinə qoy.',
      prompt: 'Ofisdə eşitdiklərin.\nHər birinə mənasını qoş.',
      rows: [{ en: 'dot', az: 'nöqtə (.)', from: 'other', voice: 'strangerM' }, { en: "What's your email?", az: 'E-poçtun nədir?', from: 'other', voice: 'strangerF' }, { en: 'Email, please.', az: 'E-poçt, zəhmət olmasa.', from: 'other', voice: 'strangerM2' }],
      extra: ['Telefon nömrən nədir?'],
      variants: [other('Bir mənası yerində deyil.', ex("dot — nöqtə (.); What's your email? — E-poçtun nədir?; Email, please. — E-poçt, zəhmət olmasa.", 'Sual və xahiş fərqlidir; dot — nöqtədir.', "What's your email? — sual; Email, please. — xahiş.", 'mail dot com'))],
      review: {
        title: 'Kim nə dedi?', why: 'Hər sözün mənasını tapdın.', hint: 'Əvvəl ən əmin olduğun sözü yerinə qoy.',
        prompt: 'E-poçt sözləri.\nHər birinə mənasını qoş.',
        rows: [{ en: 'at', az: '@', from: 'other', voice: 'strangerM' }, { en: 'dot', az: '.', from: 'other', voice: 'strangerF' }, { en: "What's your phone number?", az: 'Telefon nömrən nədir?', from: 'other', voice: 'strangerM2' }],
        extra: ['E-poçtun nədir?'],
        variants: [other('Bir mənası yerində deyil.', ex("at — @; dot — .; What's your phone number? — Telefon nömrən nədir?", 'at — @ işarəsi, dot — nöqtə.', 'at — @; dot — nöqtə.', MY))],
      },
    },
    {
      type: 'word', id: 'u2d6_c08', number: 8, scenes: ['u2/word-at'],
      word: 'at', pronunciation: '/æt/', reading: 'ət', az: '@ (e-poçtda)',
      notes: ['@ işarəsi “at” deyilir (oxunuşu “ət”), “et” yox.'],
      example: MY, exampleAz: 'nadia@mail.com',
    },
    {
      type: 'write', id: 'u2d6_c09', number: 9, title: 'Dinlə və yaz', why: 'abbasova@mail.com — double B, @ və nöqtə.', hint: 'Hərfləri bir-bir yaz; qoşa hərfə diqqət et, ünvanda boşluq olmur.',
      prompt: 'Ofisdə Ms. Abbasova e-poçt ünvanını deyir.\nÜnvanı yaz.', audio: "It's A-double B-A-S-O-V-A at mail dot com.", placeholder: 'E-poçt ünvanı',
      rule: exact('abbasova@mail.com'),
      variants: [asWords('abbasova@mail.com', 'abbasova at mail dot com'), other('Ünvanı yoxla.', ex('abbasova@mail.com', '“double B” — BB, sonra @, mail, nöqtə, com.', 'double B — BB; at — @.', "It's A-double B-A-S-O-V-A at mail dot com."))],
      review: {
        title: 'Dinlə və yaz', why: 'guliyev7@mail.com — hərflər, rəqəm, @ və nöqtə.', hint: 'Hərfləri və rəqəmi bir-bir yaz; ünvanda boşluq olmur.',
        prompt: 'E-poçt ünvanını yaz.', audio: "It's G-U-L-I-Y-E-V seven at mail dot com.", placeholder: 'E-poçt ünvanı',
        rule: exact('guliyev7@mail.com'),
        variants: [asWords('guliyev7@mail.com', 'guliyev7 at mail dot com'), other('Ünvanı yoxla.', ex('guliyev7@mail.com', 'Hərflər G-U-L-I-Y-E-V, rəqəm 7, sonra @, mail, nöqtə, com.', 'at — @; dot — nöqtə.', "It's G-U-L-I-Y-E-V seven at mail dot com."))],
      },
    },
    {
      type: 'match', mode: 'order', id: 'u2d6_c13', number: 13, title: 'Söhbəti sırala', why: 'Sual, ünvan, hərf-hərf xahişi və hərflər düz sıradadır.', hint: 'Əvvəl sual gəlir; sözü tanımayan nə soruşur?',
      prompt: 'Ofisdə e-poçt mübadiləsi.\nBalonlara toxun, söhbəti sıraya düz.',
      rows: [{ en: '1', az: "What's your email?", from: 'other', voice: 'strangerM' }, { en: '2', az: "It's paris five at mail dot com.", from: 'other', voice: 'strangerF' }, { en: '3', az: 'Paris? How do you spell it?', from: 'other', voice: 'strangerM' }, { en: '4', az: "P-A-R-I-S five at mail dot com.", from: 'other', voice: 'strangerF' }],
      extra: [],
      variants: [other('Söhbətin sırası düz deyil.', ex("What's your email? → It's paris five at mail dot com. → Paris? How do you spell it? → P-A-R-I-S five at mail dot com.", 'Sual, ünvan, hərf-hərf xahişi, sonra hərflər.', "How do you spell it? — xahiş; P-A-R-I-S — hərflər.", "What's your email?"))],
      review: {
        title: 'Söhbəti sırala', why: 'Sual, ünvan, xahiş və yavaş təkrar düz sıradadır.', hint: 'Əvvəl sual gəlir; çox sürətli olanda nə xahiş edirsən?',
        prompt: 'Kursda e-poçt mübadiləsi.\nBalonlara toxun, söhbəti sıraya düz.',
        rows: [{ en: '1', az: "Excuse me, what's your email?", from: 'other', voice: 'strangerF' }, { en: '2', az: "It's B-A-K-U nine at mail dot com.", from: 'other', voice: 'strangerM' }, { en: '3', az: 'Sorry? More slowly, please.', from: 'other', voice: 'strangerF' }, { en: '4', az: 'B… A… K… U… nine at mail dot com.', from: 'other', voice: 'strangerM' }],
        extra: [],
        variants: [other('Söhbətin sırası düz deyil.', ex("Excuse me, what's your email? → It's B-A-K-U nine at mail dot com. → Sorry? More slowly, please. → B… A… K… U…", 'Ünvanı çox sürətlə dedi; xahişdən sonra yavaş təkrar etdi.', 'More slowly, please. — sürətli idi; Say that again, please. — eşitmədin.', 'Sorry? More slowly, please.'))],
      },
    },
    {
      type: 'voice', id: 'u2d6_c10', number: 10, title: 'E-poçtunu de', why: 'Ünvanını dedin: @ — at, nöqtə — dot.', hint: 'Ünvanı hərf-hərf de; işarələri ingiliscə de.',
      prompt: 'Yeni iş yoldaşı soruşur: “What\'s your email?”\nÖz e-poçtunu de (istəsən, uydurma).', audio: "What's your email?", reply: 'Thanks!',
      rule: own(EMAIL_SAID, MY),
      variants: [other("It's [ad] at mail dot com.", ex(MY, '@ “at”, nöqtə “dot” deyilir, “et” və “nöqtə” yox.', 'at — @; dot — nöqtə.', MY))],
      review: {
        title: 'E-poçtunu de', why: 'Ünvanını dedin: @ — at, nöqtə — dot.', hint: 'Ünvanı hərf-hərf de; işarələri ingiliscə de.',
        prompt: 'İdman zalının qəbulu soruşur: “Email, please.”\nÖz e-poçtunu de (istəsən, uydurma).', audio: 'Email, please.', reply: 'Thank you!',
        rule: own(EMAIL_SAID, MY),
        variants: [other("It's [ad] at mail dot com.", ex(MY, '@ “at”, nöqtə “dot” deyilir.', 'at — @; dot — nöqtə.', MY))],
      },
    },
    {
      type: 'write', id: 'u2d6_c17', number: 8, title: 'Cavab yaz', why: 'E-poçtunu yazdın: @ və nöqtə ilə.', hint: 'Ünvanı işarələrlə yaz: @ və nöqtə.',
      prompt: 'Yeni iş yoldaşı mesaj yazır.\nÖz e-poçtunu yaz (istəsən, uydurma).', placeholder: 'Cavabını yaz',
      chat: { partner: 'Yeni iş yoldaşı', from: 'other', voice: 'strangerF', lines: [{ from: 'other', voice: 'strangerF', text: "Hi! What's your email?" }] }, rule: own(EMAIL, 'nadia@mail.com'),
      variants: [asWords('nadia@mail.com', 'at mail dot com'), other('Ünvanı yoxla.', ex('nadia@mail.com', 'Ünvanda @ və nöqtə olur, boşluq olmur.', 'at — @; dot — nöqtə.', MY))],
      review: {
        title: 'Cavab yaz', why: 'E-poçtunu yazdın: @ və nöqtə ilə.', hint: 'Ünvanı işarələrlə yaz: @ və nöqtə.',
        prompt: 'Yeni iş yoldaşı mesaj yazır.\nÖz e-poçtunu yaz (istəsən, uydurma).', placeholder: 'Cavabını yaz',
        chat: { partner: 'Yeni iş yoldaşı', from: 'other', voice: 'strangerM', lines: [{ from: 'other', voice: 'strangerM', text: 'Hello! Email, please.' }] }, rule: own(EMAIL, 'nadia@mail.com'),
        variants: [asWords('nadia@mail.com', 'at mail dot com'), other('Ünvanı yoxla.', ex('nadia@mail.com', 'Ünvanda @ və nöqtə olur, boşluq olmur.', 'at — @; dot — nöqtə.', MY))],
      },
    },
    {
      type: 'choice', id: 'u2d6_c11', number: 11, title: 'Sözü tamamla', why: '@ — at.', hint: '@ işarəsi ingiliscə necə deyilir? Azərbaycanca oxunuşa aldanma.',
      prompt: 'Oğlan e-poçtunu deyir: kb@mail.com.\nHansı söz çatmır?', gap: { voice: 'strangerM', before: "It's K-B", after: 'mail dot com.' },
      options: ['at', 'et', 'dot'], answer: 'at',
      variants: [
        pick('et', '“et” ingiliscə söz deyil.', ex('at', '@ işarəsi ingiliscə “at” deyilir, “et” yox.', 'at — @; dot — nöqtə.', MY)),
        pick('dot', '“dot” nöqtədir.', ex('at', 'Bu yerdə @ var, nöqtə yox.', 'at — @; dot — nöqtə.', MY)),
      ],
      review: {
        title: 'Sözü tamamla', why: '. — dot.', hint: 'Nöqtə ingiliscə necə deyilir? Azərbaycanca sözə aldanma.',
        prompt: 'Qız e-poçtunu deyir: paris5@mail.com.\nHansı söz çatmır?', gap: { voice: 'strangerF', before: "It's P-A-R-I-S five at mail", after: 'com.' },
        options: ['dot', 'nöqtə', 'at'], answer: 'dot',
        variants: [
          pick('nöqtə', 'İngiliscə ünvanda nöqtə “dot” deyilir.', ex('dot', 'Nöqtə ingiliscə “dot” deyilir.', 'dot — nöqtə; at — @.', "It's P-A-R-I-S five at mail dot com.")),
          pick('at', '“at” @ işarəsidir.', ex('dot', 'Bu yerdə nöqtə var, @ yox.', 'at — @; dot — nöqtə.', "It's P-A-R-I-S five at mail dot com.")),
        ],
      },
    },
    {
      type: 'two', id: 'u2d6_c12', number: 12, title: 'Formanı doldur', why: 'Adını, soyadını və e-poçtunu yazdın.', hint: 'Hər sətrin başlığını oxu; e-poçtda @ və nöqtə olmalıdır.', scenes: ['u2/form-office'],
      prompt: 'Ofisdə ilk günündür.\nYeni işçi vərəqini doldur (istəsən, uydurma e-poçt yaz).', form: { title: 'Yeni işçi', subtitle: 'Ofis qeydiyyatı' },
      fields: [
        { id: 'u2d6_c12a', label: 'First name', placeholder: 'Adını yaz', rule: own(NAME, '[ad]'), purpose: 'adını yazmaq', empty: 'Adını da yaz.' },
        { id: 'u2d6_c12b', label: 'Last name', placeholder: 'Soyadını yaz', rule: own(NAME, 'Mammadova'), purpose: 'soyadını yazmaq', empty: 'Soyadını da yaz.' },
        { id: 'u2d6_c12c', label: 'Email', placeholder: 'E-poçtunu yaz', rule: own(EMAIL, 'nadia@mail.com'), purpose: 'e-poçtunu yazmaq', empty: 'E-poçtunu da yaz.' },
      ],
      variants: [
        { field: 'u2d6_c12a', match: { other: true }, explain: ex('[ad]', 'Bu sətirdə yalnız adın lazımdır.', 'First name — adın; Last name — soyadın.', 'My first name is [ad]') },
        { field: 'u2d6_c12b', match: { other: true }, explain: ex('Mammadova', 'Bu sətirdə yalnız soyadın lazımdır.', 'First name — adın; Last name — soyadın.', 'My last name is Mammadova.') },
        { field: 'u2d6_c12c', match: { other: true }, explain: ex('nadia@mail.com', 'Ünvanda @ və nöqtə olur, söz yox.', 'at — @; dot — nöqtə.', MY) },
      ],
      review: {
        title: 'Formanı doldur', why: 'Adını, soyadını və e-poçtunu yazdın.', hint: 'Hər sətrin başlığını oxu; sıra fərqli ola bilər.', scenes: ['u2/form-library'],
        prompt: 'Kitabxanaya yazılırsan.\nVərəqi doldur (istəsən, uydurma e-poçt yaz).', form: { title: 'Kitabxana', subtitle: 'Yeni oxucu' },
        fields: [
          { id: 'u2d6_c12c', label: 'Email', placeholder: 'E-poçtunu yaz', rule: own(EMAIL, 'nadia@mail.com'), purpose: 'e-poçtunu yazmaq', empty: 'E-poçtunu da yaz.' },
          { id: 'u2d6_c12b', label: 'Last name', placeholder: 'Soyadını yaz', rule: own(NAME, 'Mammadova'), purpose: 'soyadını yazmaq', empty: 'Soyadını da yaz.' },
          { id: 'u2d6_c12a', label: 'First name', placeholder: 'Adını yaz', rule: own(NAME, '[ad]'), purpose: 'adını yazmaq', empty: 'Adını da yaz.' },
        ],
        variants: [
          { field: 'u2d6_c12c', match: { other: true }, explain: ex('nadia@mail.com', 'Ünvanda @ və nöqtə olur, söz yox.', 'at — @; dot — nöqtə.', MY) },
          { field: 'u2d6_c12b', match: { other: true }, explain: ex('Mammadova', 'Bu sətirdə yalnız soyadın lazımdır.', 'Last name — soyadın; First name — adın.', 'My last name is Mammadova.') },
          { field: 'u2d6_c12a', match: { other: true }, explain: ex('[ad]', 'Bu sətirdə yalnız adın lazımdır.', 'Last name — soyadın; First name — adın.', 'My first name is [ad]') },
        ],
      },
    },
  ],
  result: {
    done: ['Dərs 6 · 2-ci hissə tamamlandı', 'Artıq e-poçtu deyir, eşidib yazır və formaya yaza bilirsən.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'E-poçt sözlərini və ünvanı eşidib anlamaq', tasks: ['u2d6_c07', 'u2d6_c11', 'u2d6_c13'] },
      { group: 'Yazı', text: 'Eşitdiyin ünvanı yazmaq, öz ünvanını yazmaq, formanı doldurmaq', tasks: ['u2d6_c09', 'u2d6_c17', 'u2d6_c12'] },
      { group: 'Danışıq', text: 'Öz e-poçtunu demək', tasks: ['u2d6_c10'] },
    ],
    closing: 'Növbəti dərs — 11–20: idman zalında nömrələr.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: 'at', translation: '@', example: MY, exampleAz: 'nadia@mail.com', usageNote: '@ — “at” (oxunuşu “ət”), “et” yox.', pronunciation: '/æt/', teachCard: 'u2d6_c08' },
  ],
};
