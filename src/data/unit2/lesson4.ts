// Bölmə 2 · Dərs 4 — Hərf-hərf de. 26 Nov 2026: two parts (a lesson part is 8–12 screens, nothing removed).
// 1-ci hissə: How do you spell it? · It's B-A-K-U. · double. 2-ci hissə: Can you spell it, please? və hərf-hərf danışmaq.
// Otel resepsiyası. Personaj adları boşdur: yer adları (Tbilisi, London, İstanbul…), formadakı soyadlar və öyrənənin öz adı hərf-hərf deyilir.
// Spiral: hərflər (Dərs 3), What's your name?, Hello, Sorry? More slowly, please., Is that right? / Yes, that's right. (Dərs 2).
import type { DesignLesson } from '../designLessonTypes';
import { ex, exact, goal, other, pick } from '../unit1/build';
import { NAME_SPELLED, notices, own, resultTexts } from './shared';

const askSpell = goal(['askSpell'], ['Can you spell it, please?', 'How do you spell it?']);
const myName = own(NAME_SPELLED, "It's N-A-D-I-A.");

export const lesson4: DesignLesson = {
  id: 'a1_en_b2_d4', order: 26, unit: 2, number: 4, part: 1, title: 'Hərf-hərf de', section: 'Şəxsi məlumat',
  notices,
  cards: [
    {
      type: 'intro', id: 'u2d4_c01', badge: 'Şəxsi məlumat', subtitle: 'Otel resepsiyasında şəhərlər və soyadlar hərf-hərf deyilir.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Hərf-hərf necə yazıldığını soruşa bilirəm.' },
        { icon: 'wave', text: 'Hərf-hərf deyiləni, qoşa hərfi də, eşidib tanıyıram.' },
      ],
    },
    {
      type: 'word', id: 'u2d4_c02', number: 2, scenes: ['u2/word-how-spell'],
      word: 'How do you spell it?', pronunciation: '/haʊ du ju spel ɪt/', reading: 'hau du yu spel it?', az: 'Hərf-hərf necə yazılır?',
      notes: ['spell — hərf-hərf demək.'],
      example: 'Tbilisi? How do you spell it?', exampleAz: 'Tbilisi? Hərf-hərf necə yazılır?',
    },
    {
      type: 'word', id: 'u2d4_c04', number: 4, scenes: ['u2/word-its-baku'],
      word: "It's B-A-K-U.", pronunciation: '/ɪts bi eɪ keɪ ju/', reading: 'its bi-ey-key-yu', az: 'B-A-K-U-dur.',
      structure: ["It's + hərflər."],
      example: "How do you spell it? — It's B-A-K-U.", exampleAz: 'Hərf-hərf necə yazılır? — B-A-K-U.',
    },
    {
      type: 'write', id: 'u2d4_c05', number: 5, letters: ['R', 'I', 'G', 'A', 'J', 'E', 'Y', 'K'], title: 'Hərfləri tut', why: 'R-I-G-A — Riqa.', hint: 'Hər hərfi eşidən kimi toxun; “ci” və “cey” fərqinə qulaq as.',
      prompt: 'Eşitdiyin hərflərə toxun.', audio: "It's R-I-G-A.", placeholder: 'Şəhər',
      rule: exact('RIGA'),
      variants: [other('Hərfləri bir-bir dinlə.', ex('RIGA', 'Səsdə R, I, G, A deyilir: G “ci” oxunur, J isə “cey”.', 'G — ci; J — cey.', "It's R-I-G-A."))],
      review: {
        letters: ['L', 'O', 'N', 'D', 'O', 'N', 'M', 'U', 'A'], title: 'Hərfləri tut', why: 'L-O-N-D-O-N — London.', hint: 'Hər hərfi eşidən kimi toxun; “el” və “en” fərqinə qulaq as.',
        prompt: 'Eşitdiyin hərflərə toxun.', audio: "It's L-O-N-D-O-N.", placeholder: 'Şəhər',
        rule: exact('LONDON'),
        variants: [other('Hərfləri bir-bir dinlə.', ex('LONDON', 'Səsdə L, O, N, D, O, N deyilir.', 'L — el; N — en.', "It's L-O-N-D-O-N."))],
      },
    },
    {
      type: 'word', id: 'u2d4_c06', number: 6, scenes: ['u2/word-double'],
      word: 'double', pronunciation: '/ˈdʌbəl/', reading: 'dabəl', az: 'qoşa (eyni hərf iki dəfə)',
      structure: ['double L = LL'],
      notes: ['İki eyni hərf yan-yana gələndə “double” deyilir.'],
      example: 'Hello — H-E-double L-O.', exampleAz: 'Hello — H-E-qoşa L-O.',
    },
    {
      type: 'write', id: 'u2d4_c07', number: 7, title: 'Sualı qur', why: 'How-dan sonra “do” gəlir.', hint: 'Azərbaycancada olmayan kiçik bir söz ingiliscə sualda lazımdır.',
      prompt: 'Qonaq çatda səsli mesaj göndərdi: tanımadığın şəhərin adı orada səslənir.\nSözlərdən sual qur: necə yazılır?', placeholder: 'Sözlərə toxun',
      chat: { partner: 'Qonaq', from: 'other', voice: 'strangerF', lines: [{ from: 'other', voice: 'strangerF', text: '🎤' }] },
      tiles: ['How', 'you', 'spell', 'it', 'do', 'is', 'your', '?'], rule: exact('How do you spell it?'),
      variants: [other('Sıra: How do you spell it?', ex('How do you spell it?', 'How-dan sonra “do” gəlir, sonra you spell it.', 'How do you spell it? — hərf-hərf; What\'s your name? — ad.', 'Tbilisi? How do you spell it?'))],
      review: {
        title: 'Sualı qur', why: 'How-dan sonra “do” gəlir.', hint: 'Azərbaycancada olmayan kiçik bir söz ingiliscə sualda lazımdır.',
        prompt: 'Tanış səsli mesaj göndərdi: tanımadığın şəhərin adı orada səslənir.\nSözlərdən sual qur: necə yazılır?', placeholder: 'Sözlərə toxun',
        chat: { partner: 'Yeni tanış', from: 'other', voice: 'strangerM', lines: [{ from: 'other', voice: 'strangerM', text: '🎤' }] },
        tiles: ['spell', 'How', 'it', 'you', 'do', 'name', 'is', '?'], rule: exact('How do you spell it?'),
        variants: [other('Sıra: How do you spell it?', ex('How do you spell it?', 'How-dan sonra “do” gəlir, sonra you spell it.', 'How do you spell it? — hərf-hərf; What\'s your name? — ad.', 'Berlin? How do you spell it?'))],
      },
    },
    {
      type: 'choice', id: 'u2d4_c10', number: 10, title: 'Sözü tamamla', why: 'MM — double M.', hint: 'Eyni hərf yan-yana gəlir — onu necə deyirsən?',
      prompt: 'Resepsiyada oğlan qonağın soyadını hərf-hərf oxuyur: Mammadov.\nHansı söz çatmır?', gap: { voice: 'strangerM', before: "It's M-A-", after: 'M-A-D-O-V.' },
      options: ['double', 'two', 'again'], answer: 'double',
      variants: [
        pick('two', '“two M” — iki M; hərf-hərf deyəndə “double M” deyilir.', ex('double', 'Azərbaycancada “iki M” deyirik, ingiliscə “double M”.', 'double M — MM; two — 2.', "It's M-A-double M-A-D-O-V.")),
        pick('again', '“again” — bir də; xahişdə işlənir.', ex('double', '“again” təkrar xahişidir; eyni iki hərf “double” ilə deyilir.', 'double M — MM; Say that again, please. — bir də.', "It's M-A-double M-A-D-O-V.")),
      ],
      review: {
        title: 'Sözü tamamla', why: 'LL — double L.', hint: 'Eyni hərf yan-yana gəlir — onu necə deyirsən?',
        prompt: 'Kursda qız lövhədəki “Hello” sözünü hərf-hərf deyir.\nHansı söz çatmır?', gap: { voice: 'strangerF', before: 'H-E-', after: 'L-O.' },
        options: ['two', 'double', 'sorry'], answer: 'double',
        variants: [
          pick('two', '“two L” — iki L; hərf-hərf deyəndə “double L” deyilir.', ex('double', 'Azərbaycancada “iki L” deyirik, ingiliscə “double L”.', 'double L — LL; two — 2.', 'H-E-double L-O.')),
          pick('sorry', '“sorry” üzrdür.', ex('double', 'Burada üzr yox, qoşa hərf lazımdır.', 'double L — LL; Sorry! — üzr.', 'H-E-double L-O.')),
        ],
      },
    },
    {
      type: 'choice', id: 'u2d4_c14', number: 8, title: 'Dinlə və seç', why: 'M-A-double M-A-D-L-I — Mammadli.', hint: 'Qoşa hərfə və sonuncu hərfin oxunuşuna qulaq as.',
      prompt: 'Qonaq resepsiyaçının xahişi ilə soyadını hərf-hərf deyir.\nSoyad necə yazılır?', audio: "It's M-A-double M-A-D-L-I.",
      options: ['Mamadli', 'Mammadli', 'Mammadly'], answer: 'Mammadli',
      variants: [
        pick('Mamadli', '“double M” — iki M yan-yana.', ex('Mammadli', 'Səsdə “double M” var: MM.', 'double M — MM; M — tək M.', "It's M-A-double M-A-D-L-I.")),
        pick('Mammadly', 'Sonuncu hərf “ay” oxunur — I.', ex('Mammadli', 'Sonda “ay” deyilir — bu, I-dir; Y “uay” oxunur.', 'I — ay; Y — uay.', "It's M-A-double M-A-D-L-I.")),
      ],
      review: {
        title: 'Dinlə və seç', why: 'G-U-double L-U — Gullu.', hint: 'Qoşa hərfə və sonuncu hərfin oxunuşuna qulaq as.',
        prompt: 'Kursda yeni tələbə müəllimin xahişi ilə adını hərf-hərf deyir.\nAd necə yazılır?', audio: "It's G-U-double L-U.",
        options: ['Gulu', 'Gullo', 'Gullu'], answer: 'Gullu',
        variants: [
          pick('Gulu', '“double L” — iki L yan-yana.', ex('Gullu', 'Səsdə “double L” var: LL.', 'double L — LL; L — tək L.', "It's G-U-double L-U.")),
          pick('Gullo', 'Sonuncu hərf “yu” oxunur — U.', ex('Gullu', 'Sonda “yu” deyilir — bu, U-dur; O “ou” oxunur.', 'U — yu; O — ou.', "It's G-U-double L-U.")),
        ],
      },
    },
  ],
  result: {
    done: ['Dərs 4 · 1-ci hissə tamamlandı', 'Artıq hərf-hərf necə yazıldığını soruşur və hərf-hərf deyiləni tanıyırsan.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Hərf-hərf deyiləni və qoşa hərfi eşidib tanımaq', tasks: ['u2d4_c05', 'u2d4_c10', 'u2d4_c14'] },
      { group: 'Yazı', text: 'Hərf-hərf sual qurmaq', tasks: ['u2d4_c07'] },
    ],
    closing: 'Növbəti hissə — nəzakətli xahiş: Can you spell it, please?', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: 'How do you spell it?', translation: 'Hərf-hərf necə yazılır?', example: 'Tbilisi? How do you spell it?', exampleAz: 'Tbilisi? Hərf-hərf necə yazılır?', usageNote: 'spell — hərf-hərf demək.', pronunciation: '/haʊ du ju spel ɪt/', teachCard: 'u2d4_c02' },
    { word: "It's B-A-K-U.", translation: 'B-A-K-U-dur.', example: "How do you spell it? — It's B-A-K-U.", exampleAz: 'Hərf-hərf necə yazılır? — B-A-K-U.', usageNote: "It's + hərflər.", pronunciation: '/ɪts bi eɪ keɪ ju/', teachCard: 'u2d4_c04' },
    { word: 'double', translation: 'qoşa', example: 'Hello — H-E-double L-O.', exampleAz: 'Hello — H-E-qoşa L-O.', usageNote: 'İki eyni hərf: double L.', pronunciation: '/ˈdʌbəl/', teachCard: 'u2d4_c06' },
  ],
};

export const lesson4Part2: DesignLesson = {
  id: 'a1_en_b2_d4_2', order: 27, unit: 2, number: 4, part: 2, title: 'Hərf-hərf xahiş et', section: 'Şəxsi məlumat',
  notices,
  cards: [
    {
      type: 'intro', id: 'u2d4_2_c01', badge: 'Şəxsi məlumat', subtitle: 'Otel resepsiyasında adını hərf-hərf deyirsən və nəzakətlə xahiş edirsən.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Hərf-hərf deməyi nəzakətlə xahiş edə bilirəm.' },
        { icon: 'wave', text: 'Adımı hərf-hərf deyirəm, eşitdiyim soyadı yazıram.' },
      ],
    },
    {
      type: 'word', id: 'u2d4_c08', number: 8, scenes: ['u2/word-can-spell'],
      word: 'Can you spell it, please?', pronunciation: '/kən ju spel ɪt pliz/', reading: 'kən yu spel it, pliz?', az: 'Hərf-hərf deyə bilərsən, zəhmət olmasa?',
      notes: ['Daha nəzakətli xahişdir.'],
      example: 'Berlin? Can you spell it, please?', exampleAz: 'Berlin? Hərf-hərf deyə bilərsən, zəhmət olmasa?',
    },
    {
      type: 'match', id: 'u2d4_c16', number: 3, title: 'Kim nə dedi?', why: 'Hər cümlənin mənasını tapdın.', hint: 'Əvvəl ən əmin olduğun cümləni yerinə qoy.',
      prompt: 'Otel resepsiyasında eşitdiklərin.\nHər cümləyə mənasını qoş.',
      rows: [{ en: 'Can you spell it, please?', az: 'Hərf-hərf deyə bilərsən, zəhmət olmasa?', from: 'other', voice: 'strangerM' }, { en: "It's B-A-K-U.", az: 'B-A-K-U (hərflər).', from: 'other', voice: 'strangerF' }, { en: 'double L', az: 'qoşa L', from: 'other', voice: 'strangerM2' }],
      extra: ['iki dəfə de'],
      variants: [other('Bir cümlənin mənası yerində deyil.', ex("Can you spell it, please? — Hərf-hərf deyə bilərsən, zəhmət olmasa?; It's B-A-K-U. — B-A-K-U (hərflər).; double L — qoşa L", 'Xahiş, hərflər və qoşa hərf fərqli şeylərdir.', "Can you spell it, please? — xahiş; It's B-A-K-U. — cavab.", 'Berlin? Can you spell it, please?'))],
      review: {
        title: 'Kim nə dedi?', why: 'Hər cümlənin mənasını tapdın.', hint: 'Əvvəl ən əmin olduğun cümləni yerinə qoy.',
        prompt: 'Hava limanında qeydiyyatda eşitdiklərin.\nHər cümləyə mənasını qoş.',
        rows: [{ en: 'How do you spell it?', az: 'Hərf-hərf necə yazılır?', from: 'other', voice: 'strangerF' }, { en: 'Sorry? More slowly, please.', az: 'Bağışlayın? Daha yavaş, zəhmət olmasa.', from: 'other', voice: 'strangerM' }, { en: 'Can you spell it, please?', az: 'Hərf-hərf deyə bilərsən, zəhmət olmasa?', from: 'other', voice: 'strangerM2' }],
        extra: ['Adın nədir?'],
        variants: [other('Bir cümlənin mənası yerində deyil.', ex('How do you spell it? — Hərf-hərf necə yazılır?; Sorry? More slowly, please. — Bağışlayın? Daha yavaş, zəhmət olmasa.; Can you spell it, please? — Hərf-hərf deyə bilərsən, zəhmət olmasa?', 'Sual, yavaşlıq xahişi və nəzakətli xahiş fərqlidir.', 'More slowly, please. — yavaş; Can you spell it, please? — hərf-hərf.', 'London? Can you spell it, please?'))],
      },
    },
    {
      type: 'voice', id: 'u2d4_c12', number: 12, title: 'Hərf-hərf soruş', why: 'Hərf-hərf deməyi xahiş etdin.', hint: 'Bu dərsin xahişini xatırla.',
      prompt: 'Sən resepsiyaçısan: qonaq şəhərini deyir, amma yazılışını bilmirsən.\nNə edərdin?', audio: "It's Tbilisi.", reply: "It's T-B-I-L-I-S-I.",
      rule: askSpell,
      variants: [other('Can you spell it, please?', ex('Can you spell it, please?', 'Yazılışını bilmirsən — hərf-hərf deməsini xahiş edirsən.', 'Can you spell it, please? — hərf-hərf; Say that again, please. — bir də.', 'Tbilisi? Can you spell it, please?'))],
      review: {
        title: 'Hərf-hərf soruş', why: 'Hərf-hərf deməyi xahiş etdin.', hint: 'Bu dərsin xahişini xatırla.',
        prompt: 'Kursda yeni yoldaş soyadını deyir. Soyadı formaya yazmalısan, amma necə yazıldığını bilmirsən.\nNə edərdin?', audio: "It's Guliyeva.", reply: "It's G-U-L-I-Y-E-V-A.",
        rule: askSpell,
        variants: [other('Can you spell it, please?', ex('Can you spell it, please?', 'Soyadı yazmaq üçün hərflər lazımdır.', 'Can you spell it, please? — hərf-hərf; More slowly, please. — yavaş.', 'Guliyeva? Can you spell it, please?'))],
      },
    },
    {
      type: 'choice', id: 'u2d4_c03', number: 3, title: 'Dinlə və anla', why: '“spell” — hərf-hərf demək.', hint: 'Sualın sonundakı yeni sözə qulaq as.',
      prompt: 'Sən qonaqsan: otel resepsiyasında şəhərinin adını dedin.\nResepsiyaçı nə istəyir?', audio: 'Baku? How do you spell it?',
      options: ['Hərf-hərf deməyini istəyir.', 'Şəhərin adını soruşur.', 'Yavaş danışmağını istəyir.'], answer: 'Hərf-hərf deməyini istəyir.',
      variants: [
        pick('Şəhərin adını soruşur.', 'Adı artıq dedin — indi hərfləri istəyir.', ex('Hərf-hərf deməyini istəyir.', 'O, adı təkrar edir və “spell” deyir — hərfləri istəyir.', 'How do you spell it? — hərf-hərf; More slowly, please. — yavaş.', 'Baku? How do you spell it?')),
        pick('Yavaş danışmağını istəyir.', 'Səsdə “slowly” yoxdur.', ex('Hərf-hərf deməyini istəyir.', 'Səsdə “slowly” yox, “spell” var.', 'How do you spell it? — hərf-hərf; More slowly, please. — yavaş.', 'Baku? How do you spell it?')),
      ],
      review: {
        title: 'Dinlə və anla', why: '“spell” — hərf-hərf demək.', hint: 'Sualın sonundakı sözlərə qulaq as.',
        prompt: 'Sən yeni üzvsən: idman zalında qeydiyyatdasan, soyadını dedin.\nQeydiyyatçı nə istəyir?', audio: 'Sorry? Can you spell it, please?',
        options: ['Soyadını soruşur.', 'Hərf-hərf deməyini istəyir.', 'Təşəkkür edir.'], answer: 'Hərf-hərf deməyini istəyir.',
        variants: [
          pick('Soyadını soruşur.', 'Soyadı artıq dedin — indi hərfləri istəyir.', ex('Hərf-hərf deməyini istəyir.', 'O, “spell” deyir — hərfləri istəyir.', 'Can you spell it, please? — hərf-hərf; Thank you! — təşəkkür.', 'Sorry? Can you spell it, please?')),
          pick('Təşəkkür edir.', 'Səsdə “thank you” yoxdur, “please” xahişdir.', ex('Hərf-hərf deməyini istəyir.', '“please” xahişdir, təşəkkür deyil.', 'Can you spell it, please? — xahiş; Thank you! — təşəkkür.', 'Sorry? Can you spell it, please?')),
        ],
      },
    },
    {
      type: 'write', id: 'u2d4_c15', number: 6, title: 'Mesajla xahiş et', why: 'Hərf-hərf yazmağı xahiş etdin.', hint: 'Bu hissənin xahişini xatırla.',
      prompt: 'Sən resepsiyaçısan: qonaq səsli mesaj göndərib, şəhərinin adının yazılışını bilmirsən.\nMesajla cavab yaz.', placeholder: 'Mesajını yaz',
      chat: { partner: 'Qonaq', from: 'other', voice: 'strangerF', lines: [{ from: 'other', voice: 'strangerF', text: '🎤' }] }, rule: askSpell,
      variants: [other('Can you spell it, please?', ex('Can you spell it, please?', 'Yazılışını bilmirsən — hərf-hərf yazmasını xahiş edirsən.', 'Can you spell it, please? — hərf-hərf; Say that again, please. — bir də.', 'Tbilisi? Can you spell it, please?'))],
      review: {
        title: 'Mesajla xahiş et', why: 'Hərf-hərf yazmağı xahiş etdin.', hint: 'Bu hissənin xahişini xatırla.',
        prompt: 'Yeni tanış səsli mesajda soyadını göndərib. Onu siyahıya yazmalısan, amma necə yazıldığını bilmirsən.\nMesajla cavab yaz.', placeholder: 'Mesajını yaz',
        chat: { partner: 'Yeni tanış', from: 'other', voice: 'strangerM', lines: [{ from: 'other', voice: 'strangerM', text: '🎤' }] }, rule: askSpell,
        variants: [other('Can you spell it, please?', ex('Can you spell it, please?', 'Soyadı yazmaq üçün hərflər lazımdır.', 'Can you spell it, please? — hərf-hərf; More slowly, please. — yavaş.', 'Guliyeva? Can you spell it, please?'))],
      },
    },
    {
      type: 'match', mode: 'order', id: 'u2d4_c13', number: 13, title: 'Söhbəti sırala', why: 'Sual, hərflər, xahiş və yavaş təkrar düz sıradadır.', hint: 'Əvvəl sual gəlir; çox sürətli olanda nə xahiş edirsən?',
      prompt: 'Otel resepsiyası: qonaq şəhərini dedi.\nBalonlara toxun, söhbəti sıraya düz.',
      rows: [{ en: '1', az: 'Istanbul? How do you spell it?', from: 'other', voice: 'strangerM' }, { en: '2', az: "It's I-S-T-A-N-B-U-L.", from: 'other', voice: 'strangerF' }, { en: '3', az: 'Sorry? More slowly, please.', from: 'other', voice: 'strangerM' }, { en: '4', az: 'I… S… T… A… N… B… U… L.', from: 'other', voice: 'strangerF' }],
      extra: [],
      variants: [other('Söhbətin sırası düz deyil.', ex("Istanbul? How do you spell it? → It's I-S-T-A-N-B-U-L. → Sorry? More slowly, please. → I… S… T…", 'Sual, hərflər, sonra yavaş təkrar xahişi.', 'How do you spell it? — sual; More slowly, please. — xahiş.', 'Istanbul? How do you spell it?'))],
      review: {
        title: 'Söhbəti sırala', why: 'Xahiş, hərflər, yoxlama və təsdiq düz sıradadır.', hint: 'Əvvəl xahiş gəlir; hərfləri eşidən onları yoxlayır.',
        prompt: 'Hava limanında qeydiyyat: yolçu şəhərini dedi.\nBalonlara toxun, söhbəti sıraya düz.',
        rows: [{ en: '1', az: 'Paris? Can you spell it, please?', from: 'other', voice: 'strangerF' }, { en: '2', az: "It's P-A-R-I-S.", from: 'other', voice: 'strangerM' }, { en: '3', az: 'P-A-R-I-S. Is that right?', from: 'other', voice: 'strangerF' }, { en: '4', az: "Yes, that's right.", from: 'other', voice: 'strangerM' }],
        extra: [],
        variants: [other('Söhbətin sırası düz deyil.', ex("Paris? Can you spell it, please? → It's P-A-R-I-S. → P-A-R-I-S. Is that right? → Yes, that's right.", 'Xahiş, hərflər, yoxlama, sonra təsdiq.', "Is that right? — yoxlama; Yes, that's right. — təsdiq.", 'Paris? Can you spell it, please?'))],
      },
    },
    {
      type: 'write', id: 'u2d4_c11', number: 11, title: 'Dinlə və yaz', why: 'H-A-S-A-N-O-V — Hasanov.', hint: 'Hər hərfi eşidən kimi yaz; A — “ey”, O — “ou”.',
      prompt: 'Soyadı yaz.', audio: "It's H-A-S-A-N-O-V.", placeholder: 'Soyad',
      rule: exact('Hasanov'),
      variants: [other('Hərfləri yoxla.', ex('Hasanov', 'Səsdə H, A, S, A, N, O, V deyilir; A “ey” oxunur.', 'A — ey; E — i.', "It's H-A-S-A-N-O-V."))],
      review: {
        title: 'Dinlə və yaz', why: 'A-double B-A-S-O-V — Abbasov.', hint: 'Hər hərfi eşidən kimi yaz; qoşa hərfə diqqət et.',
        prompt: 'Soyadı yaz.', audio: "It's A-double B-A-S-O-V.", placeholder: 'Soyad',
        rule: exact('Abbasov'),
        variants: [other('Hərfləri yoxla.', ex('Abbasov', '“double B” — iki B yan-yana: BB.', 'double B — BB; double L — LL.', "It's A-double B-A-S-O-V."))],
      },
    },
    {
      type: 'voice', id: 'u2d4_c09', number: 9, title: 'Adını hərf-hərf de', why: 'Adını hərf-hərf dedin.', hint: 'Adının hər hərfini ingiliscə oxunuşla, ayrı-ayrı de.',
      prompt: 'Sən qonaqsan. Resepsiyaçı adını soruşur.\nAdını hərf-hərf de (Ş → SH, Ə → A).', audio: "What's your name? How do you spell it?", reply: 'Thank you!',
      rule: myName,
      variants: [other("It's + hərflər.", ex("It's [ad]", 'Adını hərf-hərf de: hər hərfin ingiliscə oxunuşu ilə.', "How do you spell it? — It's B-A-K-U.", "It's B-A-K-U."))],
      review: {
        title: 'Adını hərf-hərf de', why: 'Adını hərf-hərf dedin.', hint: 'Adının hər hərfini ingiliscə oxunuşla, ayrı-ayrı de.',
        prompt: 'Müəllim adını siyahıya yazır.\nAdını hərf-hərf de (Ş → SH, Ə → A).', audio: 'Can you spell it, please?', reply: 'Thanks!',
        rule: myName,
        variants: [other("It's + hərflər.", ex("It's [ad]", 'Adını hərf-hərf de: hər hərfin ingiliscə oxunuşu ilə.', "Can you spell it, please? — It's L-O-N-D-O-N.", "It's L-O-N-D-O-N."))],
      },
    },
  ],
  result: {
    done: ['Dərs 4 · 2-ci hissə tamamlandı', 'Artıq adını hərf-hərf deyir, hərf-hərf deyiləni yazır və bunu nəzakətlə xahiş edə bilirsən.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Hərf-hərf xahişi və söhbəti anlamaq', tasks: ['u2d4_c16', 'u2d4_c03', 'u2d4_c13'] },
      { group: 'Yazı', text: 'Hərf-hərf yazmağı xahiş etmək və soyadı yazmaq', tasks: ['u2d4_c15', 'u2d4_c11'] },
      { group: 'Danışıq', text: 'Adını hərf-hərf demək və bunu xahiş etmək', tasks: ['u2d4_c09', 'u2d4_c12'] },
    ],
    closing: 'Növbəti dərs — ad və soyad: qeydiyyat vərəqi.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: 'Can you spell it, please?', translation: 'Hərf-hərf deyə bilərsən, zəhmət olmasa?', example: 'Berlin? Can you spell it, please?', exampleAz: 'Berlin? Hərf-hərf deyə bilərsən, zəhmət olmasa?', usageNote: 'Nəzakətli xahiş.', pronunciation: '/kən ju spel ɪt pliz/', teachCard: 'u2d4_c08' },
  ],
};
