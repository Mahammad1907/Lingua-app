// Bölmə 5 · Dərs 7 — Mesaj: çətirin məndədir! (Where are you? · I'm at home. · I have your umbrella!)
// docs/BOLME_5_XERITESI.md. “Tələsik gün”: axşam, dil kafesində dərs bitib, kafedə çətir, açar qalıb. {G:gen} çətirini sən
// tapırsan (c09), sənin çətirini {F} (c12); hamı bir-birinə mesaj yazır, zəng edir. Bir hissəli dərsdir (3 kart + work, cafe) — Dərs 6 kimi.
// Götürür → Əlavə edir: Dərs 6-nın kafesi, Dərs 5-in rəngi (What color is your umbrella? — It's blue.), Dərs 3-ün Where's my…?,
// Bölmə 4-ün I have → at-ın yeni mənası (yerdə: at home, at work, at the cafe) və “əşyan məndədir” demək.
// Kart: Where are you? · I'm at home. · I have your umbrella! Vurğu: work, cafe. İzah: at home (the yoxdur) ↔ at the cafe.
// Yazılış “cafe” (vurğusuz): ekranın söz vurğusu (freshBare) və check-taught yalnız a–z hərflərini tanıyır — “café”-nin é-si kəsilirdi.
// Ekranlar: Zəng (səsli mesaj, c03), Canlı söhbət (c11), mesaj/İki mesaj, telefon zəngində səslə cavab (c09).
// Tipik səhvlər: “I'm in home”, “I'm at the home”, “Where you are?”, “I have you umbrella”, “I at home”; work — “vork” deyil.
import type { DesignLesson, ExplainCard, Variant } from '../designLessonTypes';
import { ex, other, pick } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';
import { forField } from '../unit4/shared78';

const SECTION = 'Əşyalar və rənglər';
/** The characters' names as speech recognition may write them (src/config/characters.ts `heard`). */
const NAMES = String.raw`(?:{NE:G}|elora|alora|illora|{NE:F}|tesa|tessah|{NE:B}|lameer|lamear|lemir|lamia)`;
const LEAD = String.raw`^(?:(?:hi|hello|oh|sorry|ok(?:ay)?|${NAMES})[,!.]?\s*){0,2}`;
const TAIL = String.raw`(?:[,\s]+${NAMES})?\s*[.!]*$`;

/** “I'm at home.”, “I'm home.”, “At home.”, “Hi! I'm at home, Tessa.” */
const AT_HOME = String.raw`${LEAD}(?:(?:i'm|i\s+am)\s+(?:at\s+)?home|at\s+home)${TAIL}`;
/** “I'm at work.”, “At work.” */
const AT_WORK = String.raw`${LEAD}(?:(?:i'm|i\s+am)\s+)?at\s+work${TAIL}`;
/** “Where are you?”, “Hi, Tessa! Where are you?” */
const WHERE_ARE_YOU = String.raw`${LEAD}where\s+are\s+you(?:[,\s]+${NAMES})?\s*[?.!]*$`;
/** “I have your umbrella!”, “Oh, I have your key, Lamir!” */
const HAVE_YOUR = (thing: string) => String.raw`${LEAD}(?:yes[,!.]?\s*)?i\s+have\s+your\s+${thing}${TAIL}`;

/** Saying where you are: in/at, the, the missing am. `model` is the right line. `cafe` false = c05, where only
 *  home is taught yet (work comes in c06, cafe in c07), so the explanations name only home. */
const placeMistakes = (model: string, example: string, cafe = true): Variant[] => {
  const places = cafe ? 'at home, at work' : 'at home';
  return [
  { match: { pattern: String.raw`\bin\s+(?:the\s+)?(?:home|work)\b` }, short: `${cafe ? 'Evdə, işdə' : 'Evdə'} — at: ${model}`,
    explain: ex(model, `Azərbaycancada “-də” şəkilçisi var; ingiliscə yeri at ilə deyirik: ${places}.`, `${model} — düzdür; I'm in home. — olmur.`, example), kind: 'preposition' as const },
  { match: { pattern: String.raw`\bat\s+the\s+(?:home|work)\b` }, short: `${cafe ? 'home və work-dan' : 'home-dan'} əvvəl the yoxdur: ${model}`,
    explain: ex(model, `${places} — the olmadan deyilir.`, `${model} — düzdür; I'm at the home. — olmur.`, example), kind: 'article' as const },
  // Only once cafe is taught (c07 on).
  ...(cafe ? [{ match: { pattern: String.raw`\bat\s+caf[eé]\b` }, short: 'Kafedən əvvəl the lazımdır: at the cafe.',
    explain: ex("I'm at the cafe.", 'at home, at work — sabit ifadədir, the olmur; kafedən əvvəl the gəlir: at the cafe.', "I'm at the cafe. — düzdür; I'm at cafe. — olmur.", "Where are you? — I'm at the cafe."), kind: 'article' as const }] : []),
  { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+){0,2}i\s+(?:at|in)\b` }, short: `am lazımdır: ${model}`,
    explain: ex(model, '“Mən evdəyəm” — I + am: I’m at home.', `${model} — düzdür; I at home. — olmur.`, example), kind: 'be' as const },
  ];
};

/** Asking where someone is: word order and the verb. */
const whereMistakes: Variant[] = [
  { match: { pattern: String.raw`\bwhere\s+you\s+are\b` }, short: 'Sualda are əvvəl gəlir: Where are you?',
    explain: ex('Where are you?', 'Sualda are you-dan əvvəl gəlir.', 'Where are you? — sual; I’m at home. — cavab.', "Where are you? — I'm at home."), kind: 'order' as const },
  { match: { pattern: String.raw`\bwhere\s+(?:is|am)\s+you\b|\bwhere's\s+you\b` }, short: 'you ilə are işlənir: Where are you?',
    explain: ex('Where are you?', 'you ilə are işlənir: Where are you?', 'Where are you? — düzdür; Where is you? — olmur.', "Where are you? — I'm at work."), kind: 'be' as const },
  { match: { pattern: String.raw`\bhow\s+are\s+you\b` }, short: 'How are you? — “necəsən?”; yeri Where are you? ilə soruşursan.',
    explain: ex('Where are you?', 'Harada olduğunu soruşanda Where are you? deyirsən.', 'Where are you? — haradasan; How are you? — necəsən.', "Where are you? — I'm at the cafe."), kind: 'question' as const },
];

/** “I have your umbrella!”: your, not you / my; a found thing is not shown on the phone. */
const haveMistakes = (thing: string, model: string, example: string): Variant[] => [
  { match: { pattern: String.raw`\bhave\s+you\s+${thing}\b` }, short: `“Sənin” — your: ${model}`,
    explain: ex(model, 'you — “sən”, your — “sənin”: your umbrella.', `${model} — düzdür; I have you ${thing}. — olmur.`, example), kind: 'possessive' as const },
  { match: { pattern: String.raw`\bhave\s+my\s+${thing}\b` }, short: `Əşya onundur — your: ${model}`,
    explain: ex(model, 'Əşya onundur, səndə qalıb: your.', `${model} — onun əşyası; I have my ${thing}. — öz əşyan.`, example), kind: 'possessive' as const },
  { match: { pattern: String.raw`\bhere\s+(?:it\s+is|you\s+go)\b` }, short: `Telefonda əşyanı göstərə və verə bilmirsən: ${model}`,
    explain: ex(model, 'Here it is! — tapıb göstərəndə; Here you go. — verəndə. Telefonda deyirsən ki, əşya səndədir.', `${model} — səndədir; Here it is! — budur.`, example), kind: 'situation' as const },
];

export const lesson7: DesignLesson = {
  id: 'a1_en_b5_d7', order: 87, unit: 5, number: 7, title: 'Çətirin məndədir!', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u5d7_c01', badge: SECTION, subtitle: 'Axşamdır, dil kafesində dərs bitib. Kafedə çətir, açar qalıb — hamı bir-birinə mesaj yazır.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Mesajla harada olduğumu yaza bilirəm.' },
        { icon: 'wave', text: '“Haradasan?” soruşa bilirəm.' },
        { icon: 'bye', text: '“Çətirin məndədir!” deyə bilirəm.' },
      ],
    },
    {
      type: 'word', id: 'u5d7_c02', number: 2, scenes: ['mascot/ask'],
      word: 'Where are you?', pronunciation: '/wɛr ɑr ju/', reading: 'uer ar yu?', az: 'Haradasan?',
      structure: ['Where are you?'],
      notes: ['Harada olduğunu soruşursan. you ilə are işlənir.'],
      example: 'Hi! Where are you?', exampleAz: 'Salam! Haradasan?',
    },
    {
      type: 'choice', id: 'u5d7_c03', heard: { who: 'F' }, number: 3, title: 'Səsli mesaj', why: 'Where are you? — “haradasan?” deməkdir.', hint: 'Sualın birinci sözünə qulaq as: how, yoxsa where?',
      prompt: 'Axşamdır. {F} sənə səsli mesaj göndərib.\n{F} nə soruşur?', audio: 'Hi! Where are you?', callKind: 'voice',
      options: ['Necəsən?', 'Haradasan?', 'Bu nədir?'], answer: 'Haradasan?',
      variants: [
        pick('Necəsən?', 'Səsdə how yox, where var.', ex('Haradasan?', 'Where are you? — harada olduğunu soruşur.', 'Where are you? — haradasan; How are you? — necəsən.', 'Hi! Where are you?'), 'hearing'),
        pick('Bu nədir?', 'Səsdə What’s this? yoxdur.', ex('Haradasan?', 'Where are you? — harada olduğunu soruşur.', "Where are you? — haradasan; What's this? — bu nədir.", 'Hi! Where are you?'), 'hearing'),
      ],
      review: {
        heard: { who: 'B' }, title: 'Səsli mesaj', why: 'Where are you? — “haradasan?” deməkdir.', hint: 'Sualın birinci sözünə qulaq as: how, yoxsa where?',
        prompt: 'Axşamdır. {B} sənə səsli mesaj göndərib.\n{B} nə soruşur?', audio: 'Sorry! Where are you?', callKind: 'voice',
        options: ['Haradasan?', 'Bu kimdir?', 'Necəsən?'], answer: 'Haradasan?',
        variants: [
          pick('Necəsən?', 'Səsdə how yox, where var.', ex('Haradasan?', 'Where are you? — harada olduğunu soruşur.', 'Where are you? — haradasan; How are you? — necəsən.', 'Sorry! Where are you?'), 'hearing'),
          pick('Bu kimdir?', 'Səsdə Who’s this? yoxdur.', ex('Haradasan?', 'Where are you? — harada olduğunu soruşur.', "Where are you? — haradasan; Who's this? — bu kimdir.", 'Sorry! Where are you?'), 'hearing'),
        ],
      },
    },
    {
      type: 'word', id: 'u5d7_c04', number: 4, scenes: ['mascot/point'],
      word: "I'm at home.", pronunciation: '/aɪm æt hoʊm/', reading: 'aym et houm', az: 'Evdəyəm.',
      structure: ["I'm at + yer."],
      notes: ['“Evdə” — at home. home-dan əvvəl the yoxdur.'],
      example: "Where are you? — I'm at home.", exampleAz: 'Haradasan? — Evdəyəm.',
    },
    {
      type: 'write', id: 'u5d7_c05', number: 5, title: 'Mesaj yaz', why: 'Harada olduğunu yazdın: I’m at home.', hint: 'Əvvəl I’m, sonra “evdə”. home-dan əvvəl the yoxdur.',
      prompt: 'Axşam evdəsən. {G} sənə yazır.\nCavab ver: evdəsən.', placeholder: 'Mesajını yaz',
      chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Hi! Where are you?' }], reply: 'OK!' },
      rule: said(AT_HOME, "I'm at home.", "I'm home."),
      variants: [...placeMistakes("I'm at home.", "Where are you? — I'm at home.", false), other("I'm at home.", ex("I'm at home.", 'Harada olduğunu I’m at + yer ilə yazırsan.', "I'm at home. — evdəyəm.", "Where are you? — I'm at home."))],
      review: {
        title: 'Mesaj yaz', why: 'Harada olduğunu yazdın: I’m at home.', hint: 'Əvvəl I’m, sonra “evdə”. home-dan əvvəl the yoxdur.',
        prompt: 'Bazar günüdür, sən evdəsən. {B} sənə yazır.\nCavab ver: evdəsən.', placeholder: 'Mesajını yaz',
        chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Hello! Where are you?' }], reply: 'OK!' },
        rule: said(AT_HOME, "I'm at home.", "I'm home."),
        variants: [...placeMistakes("I'm at home.", "Where are you? — I'm at home.", false), other("I'm at home.", ex("I'm at home.", 'Harada olduğunu I’m at + yer ilə yazırsan.', "I'm at home. — evdəyəm.", "Where are you? — I'm at home."))],
      },
    },
    {
      type: 'choice', id: 'u5d7_c06', number: 6, title: 'Mesajı oxu', why: 'at work — “işdə”.', hint: 'Mesajın son sözünə bax: home, yoxsa başqa söz?',
      prompt: '{B} {G:dat} yazır: “Sorry, I\'m at work.”\n{B} haradadır?',
      options: ['Evdədir.', 'İşdədir.', 'Kafedədir.'], answer: 'İşdədir.',
      variants: [
        pick('Evdədir.', 'Mesajda home yoxdur.', ex('İşdədir.', 'at work — işdə; at home — evdə.', "I'm at work. — işdəyəm; I'm at home. — evdəyəm.", "Sorry, I'm at work."), 'meaning'),
        pick('Kafedədir.', 'Mesajda kafe yoxdur — work var.', ex('İşdədir.', 'at work — işdə.', "I'm at work. — işdəyəm.", "Sorry, I'm at work."), 'meaning'),
      ],
      review: {
        title: 'Mesajı oxu', why: 'at work — “işdə”.', hint: 'Mesajın son sözünə bax: home, yoxsa başqa söz?',
        prompt: '{G} {F:dat} yazır: “Hi! I\'m at work.”\n{G} haradadır?',
        options: ['İşdədir.', 'Kafedədir.', 'Evdədir.'], answer: 'İşdədir.',
        variants: [
          pick('Evdədir.', 'Mesajda home yoxdur.', ex('İşdədir.', 'at work — işdə; at home — evdə.', "I'm at work. — işdəyəm; I'm at home. — evdəyəm.", "Hi! I'm at work."), 'meaning'),
          pick('Kafedədir.', 'Mesajda kafe yoxdur — work var.', ex('İşdədir.', 'at work — işdə.', "I'm at work. — işdəyəm.", "Hi! I'm at work."), 'meaning'),
        ],
      },
    },
    {
      type: 'write', id: 'u5d7_c07', number: 7, title: 'Mesaj yaz', why: 'İşdə olduğunu yazdın: I’m at work.', hint: '“İşdə” — at work, the olmadan.',
      prompt: 'Axşamdır, sən hələ işdəsən. {F} sənə yazır.\nCavab ver: işdəsən.', placeholder: 'Mesajını yaz',
      chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: "Hi! I'm at the cafe. Where are you?" }], reply: 'Oh, OK!' },
      rule: said(AT_WORK, "I'm at work."),
      variants: [
        { match: { pattern: String.raw`\b(?:at|in)\s+(?:the\s+)?(?:home|caf[eé])\b` }, short: 'Sən işdəsən: at work.', explain: ex("I'm at work.", 'Sən evdə və ya kafedə deyilsən — işdəsən.', "I'm at work. — işdə; I'm at the cafe. — kafedə.", "Where are you? — I'm at work."), kind: 'situation' as const },
        ...placeMistakes("I'm at work.", "Where are you? — I'm at work."),
        other("I'm at work.", ex("I'm at work.", 'İşdə olduğunu I’m at work. ilə yazırsan.', "I'm at work. — işdəyəm.", "Where are you? — I'm at work."))],
      review: {
        title: 'Mesaj yaz', why: 'İşdə olduğunu yazdın: I’m at work.', hint: '“İşdə” — at work, the olmadan.',
        prompt: 'Səhərdir, sən işdəsən. {G} sənə yazır.\nCavab ver: işdəsən.', placeholder: 'Mesajını yaz',
        chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: "Hi! I'm at home. Where are you?" }], reply: 'OK!' },
        rule: said(AT_WORK, "I'm at work."),
        variants: [
          { match: { pattern: String.raw`\b(?:at|in)\s+(?:the\s+)?(?:home|caf[eé])\b` }, short: 'Sən işdəsən: at work.', explain: ex("I'm at work.", 'Sən evdə və ya kafedə deyilsən — işdəsən.', "I'm at work. — işdə; I'm at home. — evdə.", "Where are you? — I'm at work."), kind: 'situation' as const },
          ...placeMistakes("I'm at work.", "Where are you? — I'm at work."),
          other("I'm at work.", ex("I'm at work.", 'İşdə olduğunu I’m at work. ilə yazırsan.', "I'm at work. — işdəyəm.", "Where are you? — I'm at work."))],
      },
    },
    {
      type: 'word', id: 'u5d7_c08', number: 8, scenes: ['mascot/point'],
      word: 'I have your umbrella!', pronunciation: '/aɪ hæv jɔr ʌmˈbrɛlə/', reading: 'ay hev yor ambrela!', az: 'Çətirin məndədir!',
      structure: ['I have + your + əşya.'],
      notes: ['Sözbəsöz: “sənin çətirin məndə var”. Bir şeyi tapanda və ya o səndə olanda deyilir.'],
      example: 'I have your key!', exampleAz: 'Açarın məndədir!',
    },
    {
      type: 'voice', id: 'u5d7_c09', speaker: 'G', number: 9, title: 'Telefonda cavab', why: 'Çətirin səndə olduğunu dedin: I have your umbrella!', hint: 'Əvvəl I have, sonra “sənin” — your, sonra çətir.',
      prompt: '{G} sənə zəng edir, çətirini axtarır. Çətiri kafedə sən tapmısan — indi səndədir.\nCavab ver.', audio: "Where's my umbrella?", reply: 'Oh, thanks!',
      rule: said(HAVE_YOUR('umbrella'), 'I have your umbrella!'),
      variants: [...haveMistakes('umbrella', 'I have your umbrella!', "Where's my umbrella? — I have your umbrella!"), other('I have your umbrella!', ex('I have your umbrella!', 'Çətir səndədir: I have your umbrella!', 'I have your umbrella! — çətirin məndədir.', "Where's my umbrella? — I have your umbrella!"))],
      review: {
        speaker: 'B', title: 'Telefonda cavab', why: 'Açarın səndə olduğunu dedin: I have your key!', hint: 'Əvvəl I have, sonra “sənin” — your, sonra açar.',
        prompt: '{B} sənə zəng edir, açarını axtarır. Açarı ofisdə sən tapmısan — indi səndədir.\nCavab ver.', audio: "Where's my key?", reply: 'Oh, thanks!',
        rule: said(HAVE_YOUR('key'), 'I have your key!'),
        variants: [...haveMistakes('key', 'I have your key!', "Where's my key? — I have your key!"), other('I have your key!', ex('I have your key!', 'Açar səndədir: I have your key!', 'I have your key! — açarın məndədir.', "Where's my key? — I have your key!"))],
      },
    },
    {
      type: 'choice', id: 'u5d7_c10', number: 10, title: 'Söhbəti tamamla', why: 'Kafedə olduğunu deyir: I’m at the cafe.', hint: '{G} haradadır? Kafedən əvvəl nə lazımdır?',
      prompt: '{G} hələ kafedədir. {F} ona yazır.\nHansı cavab uyğundur?',
      dialog: [{ from: 'F', text: 'Hi! Where are you?' }],
      gap: { speaker: 'G', before: '', after: '' },
      options: ["I'm at cafe.", "I'm at home.", "I'm at the cafe."], answer: "I'm at the cafe.",
      variants: [
        pick("I'm at cafe.", 'Kafedən əvvəl the lazımdır: at the cafe.', ex("I'm at the cafe.", 'Kafedən əvvəl the gəlir; home və work-dan əvvəl gəlmir.', "I'm at the cafe. — düzdür; I'm at cafe. — olmur.", "Where are you? — I'm at the cafe."), 'article'),
        pick("I'm at home.", '{G} evdə deyil — kafedədir.', ex("I'm at the cafe.", '{G} kafedədir: at the cafe.', "I'm at the cafe. — kafedə; I'm at home. — evdə.", "Where are you? — I'm at the cafe."), 'situation'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: 'İşdə olduğunu deyir: I’m at work.', hint: '{B} haradadır? work-dan əvvəl the lazımdırmı?',
        prompt: '{B} işdədir. {G} ona yazır.\nHansı cavab uyğundur?',
        dialog: [{ from: 'G', text: 'Hi! Where are you?' }],
        gap: { speaker: 'B', before: '', after: '' },
        options: ["I'm at the work.", "I'm at work.", "I'm at the cafe."], answer: "I'm at work.",
        variants: [
          pick("I'm at the work.", 'work-dan əvvəl the yoxdur: at work.', ex("I'm at work.", 'at home, at work — the olmadan; at the cafe — the ilə.', "I'm at work. — düzdür; I'm at the work. — olmur.", "Where are you? — I'm at work."), 'article'),
          pick("I'm at the cafe.", '{B} kafedə deyil — işdədir.', ex("I'm at work.", '{B} işdədir: at work.', "I'm at work. — işdə; I'm at the cafe. — kafedə.", "Where are you? — I'm at work."), 'situation'),
        ],
      },
    },
    {
      type: 'match', mode: 'reply', id: 'u5d7_c11', number: 11, title: 'Mesajlara cavab', why: 'Hər mesaja uyğun cavabı verdin.',
      prompt: 'Axşam telefonunda üç mesaj var: {F}, {B} və qonşu yazıb.\nHər mesaja uyğun cavabı seç.',
      rows: [{ en: 'Where are you?', az: "I'm at home.", from: 'F' }, { en: 'What color is your umbrella?', az: "It's blue.", from: 'B' }, { en: 'Is this your umbrella?', az: 'Yes, it is! Thanks!', from: 'other' }],
      extra: ['Sure.'],
      variants: [other('Bir mesajın cavabı yerində deyil.', ex("Where are you? — I'm at home.; What color is your umbrella? — It's blue.; Is this your umbrella? — Yes, it is! Thanks!", 'Yeri soruşana at home; rəngi soruşana It’s blue; “sənindir?” sualına Yes, it is!', "Where are you? — I'm at home.", 'Is this your umbrella? — Yes, it is!'))],
      review: {
        title: 'Mesajlara cavab', why: 'Hər mesaja uyğun cavabı verdin.',
        prompt: 'Səhər işdəsən. Telefonunda üç mesaj var: {G}, {F} və {B} yazıb.\nHər mesaja uyğun cavabı seç.',
        rows: [{ en: 'Where are you?', az: "I'm at work.", from: 'G' }, { en: 'Is this your bag?', az: "No, it isn't.", from: 'F' }, { en: 'What color is your phone?', az: "It's blue.", from: 'B' }],
        extra: ['Here you go.'],
        variants: [other('Bir mesajın cavabı yerində deyil.', ex("Where are you? — I'm at work.; Is this your bag? — No, it isn't.; What color is your phone? — It's blue.", 'Səni soruşana at work; “sənindir?” sualına No, it isn’t; rəngi soruşana rəngi de: It’s blue.', "Where are you? — I'm at work.", "What color is your phone? — It's blue."))],
      },
    },
    {
      type: 'two', id: 'u5d7_c12', number: 12, title: 'İki mesaj yaz', why: 'Harada olduğunu yazdın və onun harada olduğunu soruşdun.', hint: 'Birinci mesajda yerini de — at ilə. İkincidə sual ver — Where ilə başla.',
      prompt: 'Axşamdır, sən evdəsən. Sənin çətirin kafedə qalıb, onu {F} tapıb.\nİki mesaj yaz:\n1. Harada olduğunu de: evdəsən.\n2. {F:abl} harada olduğunu soruş.',
      thread: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: 'Hi! I have your umbrella!' }], pills: ['Bu gün · 19:10', '19:11'], replies: ['OK!', "I'm at the cafe."] },
      fields: [
        { id: 'u5d7_c12a', label: 'Birinci mesaj', placeholder: 'Harada olduğunu de', rule: said(AT_HOME, "I'm at home."), purpose: 'harada olduğunu demək', empty: 'Birinci mesajı da yaz.' },
        { id: 'u5d7_c12b', label: 'İkinci mesaj', placeholder: 'Onun yerini soruş', rule: said(WHERE_ARE_YOU, 'Where are you?'), purpose: 'onun harada olduğunu soruşmaq', empty: 'İkinci mesajı da yaz.' },
      ],
      variants: [
        forField('u5d7_c12a', { match: { pattern: String.raw`\b(?:at|in)\s+(?:the\s+)?(?:work|caf[eé])\b` }, short: 'Sən evdəsən: at home.', explain: ex("I'm at home.", 'Sən işdə və ya kafedə deyilsən — evdəsən.', "I'm at home. — evdə; I'm at the cafe. — kafedə.", "Where are you? — I'm at home."), kind: 'situation' }),
        ...placeMistakes("I'm at home.", "Where are you? — I'm at home.").map(v => forField('u5d7_c12a', v)),
        forField('u5d7_c12a', other("I'm at home.", ex("I'm at home.", 'Evdə olduğunu I’m at home. ilə yazırsan.', "I'm at home. — evdəyəm.", "Where are you? — I'm at home."))),
        ...whereMistakes.map(v => forField('u5d7_c12b', v)),
        forField('u5d7_c12b', other('Where are you?', ex('Where are you?', 'Harada olduğunu Where are you? ilə soruşursan.', 'Where are you? — haradasan?', "Where are you? — I'm at the cafe."))),
      ],
      review: {
        title: 'İki mesaj yaz', why: 'İşdə olduğunu yazdın və onun harada olduğunu soruşdun.', hint: 'Birinci mesajda yerini de — at ilə. İkincidə sual ver — Where ilə başla.',
        prompt: 'Səhərdir, sən işdəsən. Sənin açarın kafedə qalıb, onu {B} tapıb.\nİki mesaj yaz:\n1. Harada olduğunu de: işdəsən.\n2. {B:abl} harada olduğunu soruş.',
        thread: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Hi! I have your key!' }], pills: ['Bu gün · 09:40', '09:41'], replies: ['OK!', "I'm at home."] },
        fields: [
          { id: 'u5d7_c12a', label: 'Birinci mesaj', placeholder: 'Harada olduğunu de', rule: said(AT_WORK, "I'm at work."), purpose: 'harada olduğunu demək', empty: 'Birinci mesajı da yaz.' },
          { id: 'u5d7_c12b', label: 'İkinci mesaj', placeholder: 'Onun yerini soruş', rule: said(WHERE_ARE_YOU, 'Where are you?'), purpose: 'onun harada olduğunu soruşmaq', empty: 'İkinci mesajı da yaz.' },
        ],
        variants: [
          forField('u5d7_c12a', { match: { pattern: String.raw`\b(?:at|in)\s+(?:the\s+)?(?:home|caf[eé])\b` }, short: 'Sən işdəsən: at work.', explain: ex("I'm at work.", 'Sən evdə və ya kafedə deyilsən — işdəsən.', "I'm at work. — işdə; I'm at home. — evdə.", "Where are you? — I'm at work."), kind: 'situation' }),
          ...placeMistakes("I'm at work.", "Where are you? — I'm at work.").map(v => forField('u5d7_c12a', v)),
          forField('u5d7_c12a', other("I'm at work.", ex("I'm at work.", 'İşdə olduğunu I’m at work. ilə yazırsan.', "I'm at work. — işdəyəm.", "Where are you? — I'm at work."))),
          ...whereMistakes.map(v => forField('u5d7_c12b', v)),
          forField('u5d7_c12b', other('Where are you?', ex('Where are you?', 'Harada olduğunu Where are you? ilə soruşursan.', 'Where are you? — haradasan?', "Where are you? — I'm at home."))),
        ],
      },
    },
  ],
  result: {
    done: ['Dərs 7 tamamlandı', 'Artıq mesajla harada olduğunu deyir və “haradasan?” soruşursan.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Səsli mesajı və yazılı mesajı anlamaq, cavab seçmək', tasks: ['u5d7_c03', 'u5d7_c06', 'u5d7_c10', 'u5d7_c11'] },
      { group: 'Yazı', text: 'Mesajla harada olduğunu demək və soruşmaq', tasks: ['u5d7_c05', 'u5d7_c07', 'u5d7_c12a', 'u5d7_c12b'] },
      { group: 'Danışıq', text: 'Telefonda “çətirin məndədir” demək', tasks: ['u5d7_c09'] },
    ],
    closing: 'Növbəti dərs — Bölmə söhbəti: günün sonunda {F} ilə görüş.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: 'Where are you?', translation: 'Haradasan?', example: 'Hi! Where are you?', exampleAz: 'Salam! Haradasan?', usageNote: 'Harada olduğunu soruşursan; you ilə are.', pronunciation: '/wɛr ɑr ju/', teachCard: 'u5d7_c02' },
    { word: "I'm at home.", translation: 'Evdəyəm.', example: "Where are you? — I'm at home.", exampleAz: 'Haradasan? — Evdəyəm.', usageNote: 'at home — the olmadan.', pronunciation: '/aɪm æt hoʊm/', teachCard: 'u5d7_c04' },
    { word: 'work', translation: 'iş', reading: 'uörk', example: "Sorry, I'm at work.", exampleAz: 'Bağışla, işdəyəm.', usageNote: 'at work — işdə; w — dodaqlar yumrulanır, “v” deyil.', pronunciation: '/wɜrk/', teachCard: 'u5d7_c06' },
    { word: 'cafe', translation: 'kafe', reading: 'kefey', example: "Hi! I'm at the cafe.", exampleAz: 'Salam! Kafedəyəm.', usageNote: 'at the cafe — the ilə; vurğu sonda: ke-FEY. “café” də yazılır.', pronunciation: '/kæˈfeɪ/', teachCard: 'u5d7_c07' },
    { word: 'I have your umbrella!', translation: 'Çətirin məndədir!', example: 'I have your key!', exampleAz: 'Açarın məndədir!', usageNote: 'Bir şey səndə olanda: I have your + əşya.', pronunciation: '/aɪ hæv jɔr ʌmˈbrɛlə/', teachCard: 'u5d7_c08' },
  ],
};

// Müəllim izahı: at + place — at home, at work (no the) ↔ at the cafe.
export const explains: { after: string; card: ExplainCard }[] = [
  { after: 'u5d7_c07', card: {
    type: 'explain', id: 'u5d7_c07t', number: 0,
    lead: 'Harada olduğunu at ilə deyirsən: at home, at work, at the cafe.', focus: 'at',
    sections: [
      { title: 'at + yer', text: 'Azərbaycancada “-də” şəkilçisi var; ingiliscə yerdən əvvəl at gəlir.', pairs: [{ en: "I'm at home.", az: 'Evdəyəm.' }, { en: "I'm at work.", az: 'İşdəyəm.' }, { en: "I'm at the cafe.", az: 'Kafedəyəm.' }] },
      { title: 'the nə vaxt?', text: 'at home, at work — sabit ifadədir, the olmur. Kafedən əvvəl the gəlir — at the cafe.' },
    ],
    attention: '“I’m in home”, “I’m at the home” demirlər. Sualda are əvvəl gəlir: Where are you?',
  } },
];

export const ruleMeta: Record<string, { title: string; eg: string; topic: 'questions' | 'short' | 'order' | 'polite' | 'sound' | 'numbers' | 'letters' | 'country' }> = {
  u5d7_c07t: { title: 'at home, at work: harada olduğumu necə deyirəm?', eg: "I'm at home.", topic: 'order' },
};
